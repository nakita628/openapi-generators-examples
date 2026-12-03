import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
      external_customer_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
      ),
      external_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my_sub_1234567890'] }))),
      plan_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['premium'] }))),
      overridden: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      'status[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['active', 'canceled', 'incomplete', 'pending', 'terminated'])),
          ),
          v.metadata({ examples: [['active', 'pending']] }),
        ),
      ),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
        ),
      ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['active', 'terminated', 'pending', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      status: v.optional(
        v.pipe(
          v.optional(v.picklist(['active', 'pending']), 'active'),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      status: v.optional(
        v.pipe(v.optional(v.string(), 'active'), v.metadata({ examples: ['incomplete'] })),
      ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      ),
    }),
  )
  .output(v.union([AlertSchema, AlertsSchema]))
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
      privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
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
    v.object({
      external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
      subscription_status: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      ),
      fixed_charge: FixedChargeOverridableInputSchema,
    }),
  )
  .output(FixedChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
