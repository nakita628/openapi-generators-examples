import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          external_customer_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          external_id: v.pipe(v.string(), v.metadata({ examples: ['my_sub_1234567890'] })),
          plan_code: v.pipe(v.string(), v.metadata({ examples: ['premium'] })),
          overridden: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          'status[]': v.pipe(
            v.array(v.picklist(['active', 'canceled', 'incomplete', 'pending', 'terminated'])),
            v.metadata({ examples: [['active', 'pending']] }),
          ),
          'billing_entity_codes[]': v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
          ),
        }),
      ),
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
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        status: v.pipe(
          v.optional(
            v.picklist(['active', 'terminated', 'pending', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(SubscriptionExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalId: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        status: v.pipe(
          v.optional(v.picklist(['active', 'pending']), 'active'),
          v.metadata({ examples: ['active'] }),
        ),
        subscription: v.object({
          name: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
              ),
              v.metadata({ examples: ['Repository B'] }),
            ),
          ),
          ending_at: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description(
                'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
              ),
              v.metadata({ examples: ['2022-10-08T00:00:00Z'] }),
            ),
          ),
          subscription_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
              ),
              v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
            ),
          ),
          plan_overrides: v.optional(
            v.pipe(
              PlanOverridesObjectSchema,
              v.description(
                'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
              ),
            ),
          ),
          invoice_custom_section: v.optional(InvoiceCustomSectionInputSchema),
          payment_method: v.optional(
            v.pipe(
              PaymentMethodReferenceSchema,
              v.description('Optional payment method to use for processing subscription payments.'),
            ),
          ),
          consolidate_invoice: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
              ),
              v.metadata({ examples: [false] }),
            ),
          ),
          billing_entity_code: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
              ),
              v.metadata({ examples: ['default'] }),
            ),
          ),
          on_termination_credit_note: v.optional(
            v.pipe(
              v.picklist(['credit', 'refund', 'offset', 'skip']),
              v.description(
                'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
              ),
              v.metadata({ examples: ['credit'] }),
            ),
          ),
          on_termination_invoice: v.optional(
            v.pipe(
              v.picklist(['generate', 'skip']),
              v.description(
                'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
              ),
              v.metadata({ examples: ['generate'] }),
            ),
          ),
          purchase_order_number: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
              ),
              v.metadata({ examples: ['PO-123'] }),
            ),
          ),
          payment_term: v.optional(
            v.pipe(
              v.union([PaymentTermObjectSchema, v.null()]),
              v.description(
                "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
              ),
            ),
          ),
          progressive_billing_disabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          usage_thresholds: v.optional(
            v.pipe(
              v.array(UsageThresholdInputSchema),
              v.description(
                'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
              ),
            ),
          ),
          activation_rules: v.optional(
            v.pipe(
              v.array(SubscriptionActivationRuleInputSchema),
              v.description(
                'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
              ),
            ),
          ),
        }),
      }),
    )
    .output(SubscriptionExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalId: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        status: v.pipe(v.optional(v.string(), 'active'), v.metadata({ examples: ['incomplete'] })),
        on_termination_credit_note: v.optional(
          v.pipe(
            v.picklist(['credit', 'refund', 'offset', 'skip']),
            v.metadata({ examples: ['credit'] }),
          ),
        ),
        on_termination_invoice: v.optional(
          v.pipe(v.picklist(['generate', 'skip']), v.metadata({ examples: ['generate'] })),
        ),
      }),
    )
    .output(SubscriptionExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdLifetimeUsage: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    )
    .output(LifetimeUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdLifetimeUsage: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        lifetime_usage: v.object({
          external_historical_usage_amount_cents: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The historical usage amount in cents for the subscription (provided by your own application).',
            ),
            v.metadata({ examples: [100] }),
          ),
        }),
      }),
    )
    .output(LifetimeUsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdAlerts: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        per_page: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        ),
      }),
    )
    .output(AlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsExternalIdAlerts: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        body: v.union([AlertCreateInputSchema, AlertBatchCreateInputSchema]),
      }),
    )
    .output(v.union([AlertSchema, AlertsSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdAlerts: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(AlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        alert: v.intersect([
          AlertBaseInputSchema,
          v.partial(
            v.object({
              billable_metric_code: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
                ),
                v.metadata({ examples: ['storage_usage'] }),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(AlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(AlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdEntitlements: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsExternalIdEntitlements: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        entitlements: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.record(
                  v.string(),
                  v.union([v.pipe(v.number(), v.integer()), v.boolean(), v.string()]),
                ),
                v.description(
                  'Privilege values for this feature. All privileges must exist on the feature.',
                ),
              ),
            ),
            v.description(
              'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
            ),
            v.metadata({
              examples: [
                { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
              ],
            }),
          ),
        ),
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdEntitlementsFeatureCode: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode: t.procedure
    .input(
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdFixedCharges: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        per_page: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(FixedChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdCharges: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        per_page: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(ChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCode: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdChargesChargeCode: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        charge: ChargeOverridableInputSchema,
      }),
    )
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCodeFilters: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        per_page: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(ChargeFiltersPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsExternalIdChargesChargeCodeFilters: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        filter: v.object({
          cascade_updates: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
              ),
              v.metadata({ examples: [true] }),
            ),
          ),
          invoice_display_name: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
              ),
              v.metadata({ examples: ['AWS'] }),
            ),
          ),
          properties: v.optional(
            v.pipe(
              ChargePropertiesSchema,
              v.description('List of all thresholds utilized for calculating the charge.'),
            ),
          ),
          values: v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'List of possible filter values. The key and values must match one of the billable metric filters.',
            ),
            v.metadata({ examples: [{ region: ['us-east-1'] }] }),
          ),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        filter_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        filter_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        filter: v.partial(
          v.object({
            cascade_updates: v.pipe(
              v.boolean(),
              v.description(
                'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
              ),
              v.metadata({ examples: [true] }),
            ),
            invoice_display_name: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
              ),
              v.metadata({ examples: ['AWS'] }),
            ),
            properties: v.pipe(
              ChargePropertiesSchema,
              v.description('List of all thresholds utilized for calculating the charge.'),
            ),
            values: v.pipe(
              v.record(v.string(), v.array(v.string())),
              v.description(
                'List of possible filter values. The key and values must match one of the billable metric filters.',
              ),
              v.metadata({ examples: [{ region: ['us-east-1'] }] }),
            ),
          }),
        ),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        filter_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdFixedChargesFixedChargeCode: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    )
    .output(FixedChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdFixedChargesFixedChargeCode: t.procedure
    .input(
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        fixed_charge: FixedChargeOverridableInputSchema,
      }),
    )
    .output(FixedChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
