import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AlertBaseInputSchema,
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

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['subscriptions'],
    summary: 'List all subscriptions',
    description: 'This endpoint retrieves all active subscriptions.',
    successDescription: 'List of subscriptions',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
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
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'status[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['active', 'canceled', 'incomplete', 'pending', 'terminated'])),
        )
        .meta({ examples: [['active', 'pending']] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
        .exactOptional(),
    }),
  )
  .output(SubscriptionsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptions = os
  .route({
    method: 'POST',
    path: '/subscriptions',
    tags: ['subscriptions'],
    summary: 'Assign a plan to a customer',
    description:
      'This endpoint assigns a plan to a customer, creating or modifying a subscription. Ideal for initial subscriptions or plan changes (upgrades/downgrades).',
    successDescription: 'Subscription created',
  })
  .input(SubscriptionCreateInputSchema)
  .output(SubscriptionExtendedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}',
    tags: ['subscriptions'],
    summary: 'Retrieve a subscription',
    description: 'This endpoint retrieves a specific subscription.',
    successDescription: 'Subscription',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsExternalId = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{external_id}',
    tags: ['subscriptions'],
    summary: 'Update a subscription',
    description: 'This endpoint allows you to update a subscription.',
    successDescription: 'Subscription updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsExternalId = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{external_id}',
    tags: ['subscriptions'],
    summary: 'Terminate a subscription',
    description: 'This endpoint allows you to terminate a subscription.',
    successDescription: 'Subscription terminated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdLifetimeUsage = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/lifetime_usage',
    tags: ['subscriptions'],
    summary: 'Retrieve subscription lifetime usage',
    description: 'This endpoint enables the retrieval of the lifetime usage of a subscription.',
    successDescription: 'Subscription lifetime usage',
  })
  .input(
    z.object({
      external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    }),
  )
  .output(LifetimeUsageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsExternalIdLifetimeUsage = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{external_id}/lifetime_usage',
    tags: ['subscriptions'],
    summary: 'Update a subscription lifetime usage',
    description: 'This endpoint allows you to update the lifetime usage of a subscription.',
    successDescription: 'Subscription lifetime usage updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdAlerts = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/alerts',
    tags: ['subscriptions'],
    summary: 'List subscription alerts',
    description: 'This endpoint enables the retrieval of all alerts for a subscription.',
    successDescription: 'Subscription alerts',
  })
  .input(
    z.object({
      external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      subscription_status: z
        .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
        .default('active')
        .meta({ examples: ['active'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
    }),
  )
  .output(AlertsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsExternalIdAlerts = os
  .route({
    method: 'POST',
    path: '/subscriptions/{external_id}/alerts',
    tags: ['subscriptions'],
    summary: 'Create subscription alert(s)',
    description:
      'This endpoint allows you to create alerts for a subscription. Send a single alert object wrapped in `alert` key to create one alert, or an array of alert objects wrapped in `alerts` key to create multiple alerts atomically.',
    successDescription: 'Subscription alert(s) created',
  })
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
  .output(z.xor([AlertSchema, AlertsSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsExternalIdAlerts = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{external_id}/alerts',
    tags: ['subscriptions'],
    summary: 'Delete all subscription alerts',
    description: 'This endpoint allows you to delete all alerts for a subscription.',
    successDescription: 'All subscription alerts deleted',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdAlertsCode = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/alerts/{code}',
    tags: ['subscriptions'],
    summary: 'Retrieve a subscription alert',
    description: 'This endpoint enables the retrieval of a specific alert for a subscription.',
    successDescription: 'Subscription alert',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsExternalIdAlertsCode = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{external_id}/alerts/{code}',
    tags: ['subscriptions'],
    summary: 'Update a subscription alert',
    description:
      'This endpoint allows you to update an existing alert for a subscription. A non-empty `thresholds` array replaces the whole set of thresholds on the alert. When `thresholds` is left out, or sent as an empty array, the thresholds already on the alert are kept. A threshold sent with a `code` it already had, and without `notify_on`, keeps the `notify_on` it had.',
    successDescription: 'Subscription alert updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsExternalIdAlertsCode = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{external_id}/alerts/{code}',
    tags: ['subscriptions'],
    summary: 'Delete a subscription alert',
    description: 'This endpoint allows you to delete an existing alert for a subscription.',
    successDescription: 'Subscription alert deleted',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdEntitlements = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/entitlements',
    tags: ['entitlements'],
    summary: 'List all subscription entitlements',
    description:
      'This endpoint retrieves all entitlements for a specific subscription, including both plan entitlements and any subscription-specific overrides.',
    successDescription: 'List of subscription entitlements',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsExternalIdEntitlements = os
  .route({
    method: 'PATCH',
    path: '/subscriptions/{external_id}/entitlements',
    tags: ['entitlements'],
    summary: 'Update subscription entitlements',
    description:
      "This accepts a list of entitlements to update. If the feature isn't part of the subscription yet, it's added with all the privileges from the payload. If the feature is already part of the subscription (via plan or via override), the privilege and values are updated or added. All privileges must be valid for the feature. All features and privileges not part of the payload are left untouched. To remove privileges or features, use the DELETE endpoints.",
    successDescription: 'Subscription entitlements updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsExternalIdEntitlementsFeatureCode = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{external_id}/entitlements/{feature_code}',
    tags: ['entitlements'],
    summary: 'Remove an entitlement from a subscription',
    description:
      'This endpoint removes a specific feature entitlement from a subscription. The plan keeps the feature and other subscriptions are not affected, but this subscription stops getting it. It returns the full list of entitlements remaining on the subscription.',
    successDescription: 'Remaining subscription entitlements',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{external_id}/entitlements/{feature_code}/privileges/{privilege_code}',
    tags: ['entitlements'],
    summary: 'Remove a privilege from a subscription entitlement override',
    description:
      'This endpoint removes a specific privilege from a subscription entitlement. The plan keeps the privilege and other subscriptions are not affected, but this subscription stops getting it. It returns the full list of entitlements remaining on the subscription.',
    successDescription: 'Remaining subscription entitlements',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdFixedCharges = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/fixed_charges',
    tags: ['subscriptions'],
    summary: 'List all fixed charges for a subscription',
    description:
      'This endpoint retrieves all effective fixed charges for a specific subscription.\nThe `units` of each fixed charge reflect any per-subscription unit override applied to the subscription; when no override exists, the plan-level units are returned.',
    successDescription: 'List of fixed charges',
  })
  .input(
    z.object({
      external_id: z.string().meta({ examples: ['sub_1234567890'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdCharges = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/charges',
    tags: ['subscriptions'],
    summary: 'List all charges for a subscription',
    description:
      'This endpoint retrieves all effective charges for a specific subscription.\nIf the subscription has plan overrides with charge overrides, the overridden charges are returned.',
    successDescription: 'List of charges',
  })
  .input(
    z.object({
      external_id: z.string().meta({ examples: ['sub_1234567890'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdChargesChargeCode = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/charges/{charge_code}',
    tags: ['subscriptions'],
    summary: 'Retrieve a charge for a subscription',
    description:
      'This endpoint retrieves a specific effective charge for a subscription.\nIf the subscription has a plan override with a charge override, the overridden charge is returned.',
    successDescription: 'Charge',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsExternalIdChargesChargeCode = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{external_id}/charges/{charge_code}',
    tags: ['subscriptions'],
    summary: 'Override a charge for a subscription',
    description:
      'This endpoint creates or updates a charge override for a specific subscription.\nIf the subscription does not have a plan override yet, one will be created automatically.\nThe charge override allows customizing specific charge properties (invoice_display_name, min_amount_cents, properties, filters, taxes, applied_pricing_unit) without affecting the original plan charge.\nThis is a premium feature.',
    successDescription: 'Charge override created or updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdChargesChargeCodeFilters = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/charges/{charge_code}/filters',
    tags: ['subscriptions'],
    summary: 'List all filters for a charge',
    description: 'This endpoint retrieves all filters for a specific charge on a subscription.',
    successDescription: 'List of charge filters',
  })
  .input(
    z.object({
      external_id: z.string().meta({ examples: ['sub_1234567890'] }),
      charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsExternalIdChargesChargeCodeFilters = os
  .route({
    method: 'POST',
    path: '/subscriptions/{external_id}/charges/{charge_code}/filters',
    tags: ['subscriptions'],
    summary: 'Create a charge filter',
    description:
      'This endpoint creates a new filter for a specific charge on a subscription.\nThis is a premium feature.',
    successDescription: 'Charge filter created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdChargesChargeCodeFiltersFilterId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    tags: ['subscriptions'],
    summary: 'Retrieve a charge filter',
    description: 'This endpoint retrieves a specific filter for a charge on a subscription.',
    successDescription: 'Charge filter',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsExternalIdChargesChargeCodeFiltersFilterId = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    tags: ['subscriptions'],
    summary: 'Update a charge filter',
    description:
      'This endpoint updates a specific filter for a charge on a subscription.\nThis is a premium feature.',
    successDescription: 'Charge filter updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    tags: ['subscriptions'],
    summary: 'Delete a charge filter',
    description:
      'This endpoint deletes a specific filter from a charge on a subscription.\nThis is a premium feature.',
    successDescription: 'Charge filter deleted',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsExternalIdFixedChargesFixedChargeCode = os
  .route({
    method: 'GET',
    path: '/subscriptions/{external_id}/fixed_charges/{fixed_charge_code}',
    tags: ['subscriptions'],
    summary: 'Retrieve a fixed charge for a subscription',
    description:
      'This endpoint retrieves a specific effective fixed charge for a subscription.\nThe `units` reflect any per-subscription unit override applied to the subscription; when no override exists, the plan-level units are returned.',
    successDescription: 'Fixed Charge',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsExternalIdFixedChargesFixedChargeCode = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{external_id}/fixed_charges/{fixed_charge_code}',
    tags: ['subscriptions'],
    summary: 'Override a fixed charge for a subscription',
    description:
      'This endpoint creates or updates a fixed charge override for a subscription, without affecting the original plan fixed charge.\nWhen the body contains only `units` (and optionally `apply_units_immediately`), the change is recorded as a per-subscription unit override. When the body also sets `invoice_display_name`, `properties`, or `tax_codes`, it is applied as a full plan override for the subscription instead.\nWith `apply_units_immediately: true` on a pay-in-advance fixed charge the change is billed mid-period; otherwise it takes effect at the next billing period.\nThis is a premium feature.',
    successDescription: 'Fixed charge override created or updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
