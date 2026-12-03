import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddressIdSchema,
  BillingDetailsUpdateSchema,
  BusinessIdSchema,
  CollectionModeQuerySchema,
  CollectionModeSchema,
  CurrencyCodeSchema,
  CustomDataSchema,
  CustomerIdSchema,
  EffectiveFromSchema,
  MetaSchema,
  PaginatedMetaSchema,
  ScheduledChangeActionQuerySchema,
  SubscriptionChargeItemsSchema,
  SubscriptionHistoryActionQuerySchema,
  SubscriptionHistoryActorTypeQuerySchema,
  SubscriptionHistoryReasonQuerySchema,
  SubscriptionHistorySchema,
  SubscriptionHistorySourceQuerySchema,
  SubscriptionIdSchema,
  SubscriptionIncludeEnumSchema,
  SubscriptionIncludesSchema,
  SubscriptionOnPaymentFailureSchema,
  SubscriptionOnResumeSchema,
  SubscriptionPreviewSchema,
  SubscriptionSchema,
  SubscriptionStatusQuerySchema,
  SubscriptionTransactionIncludesSchema,
  SubscriptionUpdateDiscountSchema,
  SubscriptionUpdateItemsSchema,
  SubscriptionUpdateProrationBillingModeSchema,
  TimestampSchema,
} from '../components'

export const getSubscriptionsSubscriptionIdHistory = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription_id}/history',
    tags: ['Subscription history'],
    summary: 'List history for a subscription',
    description:
      "Returns a paginated list of history entries for a subscription. Use the query parameters to filter and page through results.\n\nSubscription history records the changes made to a subscription over its lifetime, so you can see what changed, when it happened, where it originated, and who made the change. Each change is a separate history entry, and some entries also include a reason.\n\nPaddle began recording subscription history on June 29, 2026. For subscriptions that existed before then, Paddle automatically creates `subscription_created` and `subscription_canceled` entries and attempts to infer details from the subscription's initial state.\n\nHistory entries are ordered by newest first by default (`id` in descending order).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscription_id: SubscriptionIdSchema,
      action: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionHistoryActionQuerySchema),
          ),
        )
        .exactOptional(),
      source: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionHistorySourceQuerySchema),
          ),
        )
        .exactOptional(),
      actor_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionHistoryActorTypeQuerySchema),
          ),
        )
        .exactOptional(),
      actor_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      reason: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionHistoryReasonQuerySchema),
          ),
        )
        .exactOptional(),
      occurred_at: z.string().exactOptional(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(SubscriptionHistorySchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['Subscriptions'],
    summary: 'List subscriptions',
    description:
      'Returns a paginated list of subscriptions. Use the query parameters to page through results.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      address_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      collection_mode: CollectionModeQuerySchema.exactOptional(),
      customer_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      price_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      scheduled_change_action: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ScheduledChangeActionQuerySchema),
          ),
        )
        .exactOptional(),
      next_billed_at: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionStatusQuerySchema),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(SubscriptionSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription_id}',
    tags: ['Subscriptions'],
    summary: 'Get a subscription',
    description:
      'Returns a subscription using its ID.\n\nUse the `include` parameter to include transaction information in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscription_id: z.string(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionIncludeEnumSchema),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionIncludesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsSubscriptionId = os
  .route({
    method: 'PATCH',
    path: '/subscriptions/{subscription_id}',
    tags: ['Subscriptions'],
    summary: 'Update a subscription',
    description:
      "Updates a subscription using its ID.\n\nWhen making changes to items or the next billing date for a subscription, you must include the `proration_billing_mode` field to tell Paddle how to bill for those changes.\n\nSend the complete list of items that you'd like to be on a subscription — including existing items. If you omit items, they're removed from the subscription.\n\nFor each item, send `price_id` and `quantity`. Paddle responds with the full price object for each price. If you're updating an existing item, you can omit the `quantity` if you don't want to update it.\n\nIf successful, your response includes a copy of the updated subscription entity. When an update results in an immediate charge, responses may take longer than usual while a payment attempt is processed.\n\nYou can't update a subscription that's `past_due`, except to remove a scheduled change by setting `scheduled_change` to `null`.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscription_id: z.string(),
      customer_id: CustomerIdSchema.meta({
        description:
          'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
      }).exactOptional(),
      address_id: AddressIdSchema.meta({
        description:
          'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
      }).exactOptional(),
      business_id: z
        .union([BusinessIdSchema, z.null()])
        .meta({
          description:
            'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
        })
        .exactOptional(),
      currency_code: CurrencyCodeSchema.meta({
        description:
          'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
      }).exactOptional(),
      next_billed_at: TimestampSchema.meta({
        description:
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
      }).exactOptional(),
      discount: z
        .union([SubscriptionUpdateDiscountSchema, z.null()])
        .meta({
          description:
            'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
        })
        .exactOptional(),
      collection_mode: CollectionModeSchema.meta({
        description:
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
      }).exactOptional(),
      billing_details: z
        .union([BillingDetailsUpdateSchema, z.null()])
        .meta({
          description:
            'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
        })
        .exactOptional(),
      scheduled_change: z
        .null()
        .meta({
          description:
            "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
        })
        .exactOptional(),
      items: z
        .array(SubscriptionUpdateItemsSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
        })
        .exactOptional(),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
      proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.exactOptional(),
      on_payment_failure:
        SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdCancel = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription_id}/cancel',
    tags: ['Subscriptions'],
    summary: 'Cancel a subscription',
    description:
      "Cancels a subscription using its ID.\n\nBy default, active subscriptions are canceled at the end of the billing period. When you send a request to cancel, Paddle creates a `scheduled_change` against the subscription entity to say that it should cancel at the end of the current billing period. Its `status` remains `active` until after the effective date of the scheduled change, at which point it changes to `canceled`.\n\nYou can cancel a subscription right away by including `effective_from` in your request, setting the value to `immediately`. If successful, your response includes a copy of the updated subscription entity with the `status` of `canceled`. Paused subscriptions can only be canceled immediately, so you must set `effective_from` to `immediately` to cancel them.\n\nYou can cancel subscriptions that are `past_due`. If you cancel at the end of the billing period, the `status` remains `past_due` until the end of the current billing period. Cancel immediately to stop the subscription right away.\n\nYou can't reinstate a canceled subscription.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscription_id: z.string(),
      effective_from: z
        .union([EffectiveFromSchema, z.null()])
        .default('next_billing_period')
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdPause = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription_id}/pause',
    tags: ['Subscriptions'],
    summary: 'Pause a subscription',
    description:
      "Pauses a subscription using its ID.\n\nBy default, subscriptions are paused at the end of the billing period. When you send a request to pause, Paddle creates a `scheduled_change` against the subscription entity to say that it should pause at the end of the current billing period. Its `status` remains `active` until after the effective date of the scheduled change, at which point it changes to `paused`.\n\nYou can pause a subscription right away by including `effective_from` in your request, setting the value to `immediately`. If successful, your response includes a copy of the updated subscription entity with the `status` of `paused`.\n\nTo set a resume date, include the `resume_at` field in your request. The subscription remains paused until the resume date, or until you send a resume request. Omit to create an open-ended pause. The subscription remains paused indefinitely, until you send a resume request.\n\nYou can pause subscriptions that are `past_due`, but you can't set `on_resume` to `continue_existing_billing_period` for them.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscription_id: z.string(),
      effective_from: z
        .union([EffectiveFromSchema, z.null()])
        .default('next_billing_period')
        .exactOptional(),
      resume_at: z
        .union([TimestampSchema, z.null()])
        .meta({
          description:
            'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
        })
        .exactOptional(),
      on_resume: SubscriptionOnResumeSchema.default('start_new_billing_period').exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdResume = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription_id}/resume',
    tags: ['Subscriptions'],
    summary: 'Resume a paused subscription',
    description:
      "Resumes a paused subscription using its ID. Only `paused` subscriptions can be resumed. If an `active` subscription has a scheduled change to pause in the future, use this operation to set or change the resume date.\n\nYou can't resume a `canceled` subscription.\n\nOn resume, Paddle bills for a subscription immediately by default. Subscription billing dates are recalculated based on the resume date. Use the `on_resume` field to change this behavior.\n\nIf successful, Paddle returns a copy of the updated subscription entity:\n\n* When resuming a `paused` subscription immediately, the subscription status is `active`, and billing dates are updated to reflect the resume date.\n* When scheduling a `paused` subscription to resume on a date in the future, the subscription status is `paused`, and `scheduled_change.action` is `resume` with `scheduled_change.effective_at` set to the scheduled resume date.\n* When changing the resume date for an `active` subscription that's scheduled to pause, the subscription status remains `active`, and `scheduled_change.resume_at` is updated on the existing `pause` scheduled change.\n\nThis operation may result in an immediate charge, so responses may take longer than usual while a payment attempt is processed.",
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ subscription_id: z.string() }))
  .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdActivate = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription_id}/activate',
    tags: ['Subscriptions'],
    summary: 'Activate a trialing subscription',
    description:
      'Activates a trialing subscription using its ID. Only automatically-collected subscriptions where the status is `trialing` can be activated.\n\nOn activation, Paddle bills for a subscription immediately. Subscription billing dates are recalculated based on the activation date (the time the activation request is made).\n\nIf successful, Paddle returns a copy of the updated subscription entity. The subscription status is `active`, and billing dates are updated to reflect the activation date.\n\nThis operation results in an immediate charge, so responses may take longer than usual while a payment attempt is processed.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ subscription_id: z.string() }))
  .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdUpdatePaymentMethodTransaction = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription_id}/update-payment-method-transaction',
    tags: ['Subscriptions'],
    summary: 'Get a transaction to update payment method',
    description:
      'Returns a transaction that you can pass to a checkout to let customers update their payment details. Only for subscriptions where `collection_mode` is `automatic`.\n\nThe transaction returned depends on the status of the related subscription:\n\n* Where a subscription is `past_due`, it returns the most recent `past_due` transaction.\n* Where a subscription is `active`, it creates a new zero amount transaction for the items on a subscription.\n\nYou can use the returned `checkout.url`, or pass the returned transaction ID to Paddle.js to open a checkout to present customers with a way of updating their payment details.\n\nThe `customer`, `address`, `business`, `discount`, `adjustments` and `adjustments_totals` properties are only returned in the response if the API key has read permissions for those related entities.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ subscription_id: z.string() }))
  .output(z.object({ data: SubscriptionTransactionIncludesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsSubscriptionIdPreview = os
  .route({
    method: 'PATCH',
    path: '/subscriptions/{subscription_id}/preview',
    tags: ['Subscriptions'],
    summary: 'Preview an update to a subscription',
    description:
      "Previews an update for a subscription without applying those changes. Typically used for previewing proration before making changes to a subscription.\n\nIf successful, your response includes `immediate_transaction`, `next_transaction`, and `recurring_transaction_details` so you can see expected transactions for the changes.\n\nThe `update_summary` object contains details of prorated credits and charges created, along with the overall result of the update.\n\nYou can't preview updates for a subscription that's `past_due`, except to remove a scheduled change by setting `scheduled_change` to `null`.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscription_id: z.string(),
      customer_id: CustomerIdSchema.meta({
        description:
          'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
      }).exactOptional(),
      address_id: AddressIdSchema.meta({
        description:
          'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
      }).exactOptional(),
      business_id: z
        .union([BusinessIdSchema, z.null()])
        .meta({
          description:
            'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
        })
        .exactOptional(),
      currency_code: CurrencyCodeSchema.meta({
        description:
          'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
      }).exactOptional(),
      next_billed_at: TimestampSchema.meta({
        description:
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
      }).exactOptional(),
      discount: z
        .union([SubscriptionUpdateDiscountSchema, z.null()])
        .meta({
          description:
            'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
        })
        .exactOptional(),
      collection_mode: CollectionModeSchema.meta({
        description:
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
      }).exactOptional(),
      billing_details: z
        .union([BillingDetailsUpdateSchema, z.null()])
        .meta({
          description:
            'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
        })
        .exactOptional(),
      scheduled_change: z
        .null()
        .meta({
          description:
            "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
        })
        .exactOptional(),
      items: z
        .array(SubscriptionUpdateItemsSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
        })
        .exactOptional(),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
      proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.exactOptional(),
      on_payment_failure:
        SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionPreviewSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdCharge = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription_id}/charge',
    tags: ['Subscriptions'],
    summary: 'Create a one-time charge for a subscription',
    description:
      "Creates a new one-time charge for a subscription. Use to bill non-recurring items to a subscription. Non-recurring items are price entities where the `billing_cycle` is `null`.\n\nYou can't create one-time charges for subscriptions that are `past_due`.\n\nIf successful, Paddle responds with the updated subscription entity. However, one-time charges aren't held against the subscription entity, so the charges billed aren't returned in the response.\n\nOnce created, to get details of a one-time charge:\n\n* When created with `effective_from` as `next_billing_period`, get the subscription the charge was billed to and use the `include` query parameter with the `next_transaction` value.\n* When created with `effective_from` as `immediately`, list transactions and use the `subscription_id` query parameter with the subscription ID of the subscription the charge was billed to.\n\nWhen an update results in an immediate charge, responses may take longer than usual while a payment attempt is processed.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(
    z.object({
      subscription_id: z.string(),
      effective_from: EffectiveFromSchema.meta({
        description: 'When one-time charges should be billed.',
      }),
      items: z
        .array(SubscriptionChargeItemsSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
        }),
      on_payment_failure:
        SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdChargePreview = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription_id}/charge/preview',
    tags: ['Subscriptions'],
    summary: 'Preview a one-time charge for a subscription',
    description:
      "Previews creating a one-time charge for a subscription without billing that charge. Typically used for previewing calculations before making changes to a subscription.\n\nOne-time charges are non-recurring items. These are price entities where the `billing_cycle` is `null`.\n\nYou can't preview one-time charges for subscriptions that are `past_due`.\n\nIf successful, your response includes `immediate_transaction`, `next_transaction`, and `recurring_transaction_details` so you can see expected transactions for the changes.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscription_id: z.string(),
      effective_from: EffectiveFromSchema.meta({
        description: 'When one-time charges should be billed.',
      }),
      items: z
        .array(SubscriptionChargeItemsSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
        }),
      on_payment_failure:
        SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionPreviewSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
