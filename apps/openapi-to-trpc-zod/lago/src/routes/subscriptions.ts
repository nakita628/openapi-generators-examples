import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AlertBaseInputSchema,
  AlertBatchCreateInputSchema,
  AlertCreateInputSchema,
  AlertSchema,
  AlertsSchema,
  ChargeFilterResponseSchema,
  ChargeFiltersPaginatedSchema,
  ChargeOverridableInputSchema,
  ChargePropertiesSchema,
  ChargeSchema,
  ChargesPaginatedSchema,
  FixedChargeOverridableInputSchema,
  FixedChargeSchema,
  FixedChargesPaginatedSchema,
  InvoiceCustomSectionInputSchema,
  LifetimeUsageSchema,
  PaymentMethodReferenceSchema,
  PaymentTermObjectSchema,
  PlanOverridesObjectSchema,
  SubscriptionActivationRuleInputSchema,
  SubscriptionCreateInputSchema,
  SubscriptionEntitlementsSchema,
  SubscriptionExtendedSchema,
  SubscriptionsPaginatedSchema,
  UsageThresholdInputSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ examples: ['my_sub_1234567890'] })
          .exactOptional(),
        plan_code: z
          .string()
          .meta({ examples: ['premium'] })
          .exactOptional(),
        overridden: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        'status[]': z
          .array(z.enum(['active', 'canceled', 'incomplete', 'pending', 'terminated']))
          .meta({ examples: [['active', 'pending']] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .array(z.string())
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(SubscriptionCreateInputSchema)
    .output(SubscriptionExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalId: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        status: z
          .enum(['active', 'terminated', 'pending', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalId: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        status: z
          .enum(['active', 'pending'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        subscription: z.object({
          name: z
            .string()
            .nullable()
            .meta({
              description:
                "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
              examples: ['Repository B'],
            })
            .exactOptional(),
          ending_at: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
              examples: ['2022-10-08T00:00:00Z'],
            })
            .exactOptional(),
          subscription_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
              examples: ['2022-08-08T00:00:00Z'],
            })
            .exactOptional(),
          plan_overrides: PlanOverridesObjectSchema.meta({
            description:
              'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
          }).exactOptional(),
          invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
          payment_method: PaymentMethodReferenceSchema.meta({
            description: 'Optional payment method to use for processing subscription payments.',
          }).exactOptional(),
          consolidate_invoice: z
            .boolean()
            .meta({
              description:
                "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
              examples: [false],
            })
            .exactOptional(),
          billing_entity_code: z
            .string()
            .meta({
              description:
                'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
              examples: ['default'],
            })
            .exactOptional(),
          on_termination_credit_note: z
            .enum(['credit', 'refund', 'offset', 'skip'])
            .meta({
              description:
                'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
              examples: ['credit'],
            })
            .exactOptional(),
          on_termination_invoice: z
            .enum(['generate', 'skip'])
            .meta({
              description:
                'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
              examples: ['generate'],
            })
            .exactOptional(),
          purchase_order_number: z
            .string()
            .nullable()
            .meta({
              description:
                'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
              examples: ['PO-123'],
            })
            .exactOptional(),
          payment_term: z
            .xor([PaymentTermObjectSchema, z.null()])
            .meta({
              description:
                "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
            })
            .exactOptional(),
          progressive_billing_disabled: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
              examples: [true],
            })
            .exactOptional(),
          usage_thresholds: z
            .array(UsageThresholdInputSchema)
            .meta({
              description:
                'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
            })
            .exactOptional(),
          activation_rules: z
            .array(SubscriptionActivationRuleInputSchema)
            .meta({
              description:
                'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
            })
            .exactOptional(),
        }),
      }),
    )
    .output(SubscriptionExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalId: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        status: z
          .string()
          .default('active')
          .meta({ examples: ['incomplete'] })
          .exactOptional(),
        on_termination_credit_note: z
          .enum(['credit', 'refund', 'offset', 'skip'])
          .meta({ examples: ['credit'] })
          .exactOptional(),
        on_termination_invoice: z
          .enum(['generate', 'skip'])
          .meta({ examples: ['generate'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdLifetimeUsage: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    )
    .output(LifetimeUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdLifetimeUsage: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        lifetime_usage: z.object({
          external_historical_usage_amount_cents: z
            .int()
            .meta({
              description:
                'The historical usage amount in cents for the subscription (provided by your own application).',
              examples: [100],
            }),
        }),
      }),
    )
    .output(LifetimeUsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdAlerts: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(AlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsExternalIdAlerts: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        body: z.xor([AlertCreateInputSchema, AlertBatchCreateInputSchema]),
      }),
    )
    .output(z.xor([AlertSchema, AlertsSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdAlerts: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['storage_threshold_alert'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(AlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['storage_threshold_alert'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        alert: z.intersection(
          AlertBaseInputSchema,
          z.object({
            billable_metric_code: z
              .string()
              .nullable()
              .meta({
                description:
                  'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
                examples: ['storage_usage'],
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(AlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['storage_threshold_alert'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(AlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdEntitlements: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsExternalIdEntitlements: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        entitlements: z
          .record(
            z.string(),
            z
              .record(z.string(), z.xor([z.int(), z.boolean(), z.string()]))
              .meta({
                description:
                  'Privilege values for this feature. All privileges must exist on the feature.',
              }),
          )
          .meta({
            description:
              'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
            examples: [
              { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdEntitlementsFeatureCode: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
        privilege_code: z.string().meta({ examples: ['max_admins'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdFixedCharges: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(FixedChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdCharges: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCode: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdChargesChargeCode: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        charge: ChargeOverridableInputSchema,
      }),
    )
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCodeFilters: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargeFiltersPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsExternalIdChargesChargeCodeFilters: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        filter: z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
              examples: [true],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .nullable()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
              examples: ['AWS'],
            })
            .exactOptional(),
          properties: ChargePropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the charge.',
          }).exactOptional(),
          values: z
            .record(z.string(), z.array(z.string()))
            .meta({
              description:
                'List of possible filter values. The key and values must match one of the billable metric filters.',
              examples: [{ region: ['us-east-1'] }],
            }),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        filter: z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
              examples: [true],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .nullable()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
              examples: ['AWS'],
            })
            .exactOptional(),
          properties: ChargePropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the charge.',
          }).exactOptional(),
          values: z
            .record(z.string(), z.array(z.string()))
            .meta({
              description:
                'List of possible filter values. The key and values must match one of the billable metric filters.',
              examples: [{ region: ['us-east-1'] }],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdFixedChargesFixedChargeCode: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(FixedChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdFixedChargesFixedChargeCode: t.procedure
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        fixed_charge: FixedChargeOverridableInputSchema,
      }),
    )
    .output(FixedChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
