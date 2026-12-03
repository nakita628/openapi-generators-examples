import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': type('string'),
      'external_customer_id?': type('string'),
      'external_id?': type('string'),
      'plan_code?': type('string'),
      'overridden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'active' | 'canceled' | 'incomplete' | 'pending' | 'terminated'").array(),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      external_id: type('string'),
      'status?': type("'active' | 'terminated' | 'pending' | 'canceled' | 'incomplete'"),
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
    type({
      external_id: type('string'),
      'status?': type("'active' | 'pending'"),
      subscription: type({
        'name?': type('string | null').describe(
          "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
        ),
        'ending_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
          ),
        'subscription_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        ),
        'plan_overrides?': PlanOverridesObjectSchema.describe(
          'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
        ),
        'invoice_custom_section?': InvoiceCustomSectionInputSchema,
        'payment_method?': PaymentMethodReferenceSchema.describe(
          'Optional payment method to use for processing subscription payments.',
        ),
        'consolidate_invoice?': type('boolean').describe(
          "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
        ),
        'billing_entity_code?': type('string').describe(
          'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
        ),
        'on_termination_credit_note?': type("'credit' | 'refund' | 'offset' | 'skip'").describe(
          'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
        ),
        'on_termination_invoice?': type("'generate' | 'skip'").describe(
          'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
        ),
        'purchase_order_number?': type('string | null').describe(
          'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        ),
        'payment_term?': type(PaymentTermObjectSchema)
          .or('null')
          .describe(
            "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
          ),
        'progressive_billing_disabled?': type('boolean').describe(
          'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
        ),
        'usage_thresholds?': type(UsageThresholdInputSchema)
          .array()
          .describe(
            'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
          ),
        'activation_rules?': type(SubscriptionActivationRuleInputSchema)
          .array()
          .describe(
            'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
          ),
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
    type({
      external_id: type('string'),
      'status?': type('string'),
      'on_termination_credit_note?': type("'credit' | 'refund' | 'offset' | 'skip'"),
      'on_termination_invoice?': type("'generate' | 'skip'"),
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
  .input(type({ external_id: type('string') }))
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
    type({
      external_id: type('string'),
      lifetime_usage: type({
        external_historical_usage_amount_cents: type('number.integer').describe(
          'The historical usage amount in cents for the subscription (provided by your own application).',
        ),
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
    type({
      external_id: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      external_id: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
    }),
  )
  .output(type(AlertSchema).or(AlertsSchema))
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
    type({
      external_id: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
      alert: type(AlertBaseInputSchema).and(
        type({
          'billable_metric_code?': type('string | null').describe(
            'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
          ),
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
    type({
      external_id: type('string'),
      code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
      'entitlements?': type({
        '[string]': type({ '[string]': 'number.integer | boolean | string' }).describe(
          'Privilege values for this feature. All privileges must exist on the feature.',
        ),
      }).describe(
        'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
      ),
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
    type({
      external_id: type('string'),
      feature_code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      feature_code: type('string'),
      privilege_code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      charge_code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      charge_code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      charge_code: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      charge_code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
      filter: type({
        'cascade_updates?': type('boolean').describe(
          'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        ),
        'invoice_display_name?': type('string | null').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        ),
        'properties?': ChargePropertiesSchema.describe(
          'List of all thresholds utilized for calculating the charge.',
        ),
        values: type({ '[string]': 'string[]' }).describe(
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        ),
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
    type({
      external_id: type('string'),
      charge_code: type('string'),
      filter_id: type('string.uuid'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      charge_code: type('string'),
      filter_id: type('string.uuid'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
      filter: type({
        'cascade_updates?': type('boolean').describe(
          'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        ),
        'invoice_display_name?': type('string | null').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        ),
        'properties?': ChargePropertiesSchema.describe(
          'List of all thresholds utilized for calculating the charge.',
        ),
        'values?': type({ '[string]': 'string[]' }).describe(
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        ),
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
    type({
      external_id: type('string'),
      charge_code: type('string'),
      filter_id: type('string.uuid'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      fixed_charge_code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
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
    type({
      external_id: type('string'),
      fixed_charge_code: type('string'),
      'subscription_status?': type(
        "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      ),
      fixed_charge: FixedChargeOverridableInputSchema,
    }),
  )
  .output(FixedChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
