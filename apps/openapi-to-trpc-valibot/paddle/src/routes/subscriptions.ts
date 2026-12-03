import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  SubscriptionResumeSchema,
  SubscriptionSchema,
  SubscriptionStatusQuerySchema,
  SubscriptionTransactionIncludesSchema,
  SubscriptionUpdateDiscountSchema,
  SubscriptionUpdateItemsSchema,
  SubscriptionUpdateProrationBillingModeSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptionsSubscriptionIdHistory: t.procedure
    .input(
      v.object({
        subscription_id: SubscriptionIdSchema,
        action: v.optional(v.array(SubscriptionHistoryActionQuerySchema)),
        source: v.optional(v.array(SubscriptionHistorySourceQuerySchema)),
        actor_type: v.optional(v.array(SubscriptionHistoryActorTypeQuerySchema)),
        actor_id: v.optional(v.array(v.string())),
        reason: v.optional(v.array(SubscriptionHistoryReasonQuerySchema)),
        occurred_at: v.optional(v.string()),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    )
    .output(v.object({ data: v.array(SubscriptionHistorySchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptions: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        address_id: v.optional(v.array(v.string())),
        collection_mode: v.optional(CollectionModeQuerySchema),
        customer_id: v.optional(v.array(v.string())),
        order_by: v.optional(v.string(), 'id[DESC]'),
        price_id: v.optional(v.array(v.string())),
        scheduled_change_action: v.optional(v.array(ScheduledChangeActionQuerySchema)),
        next_billed_at: v.optional(v.union([v.array(v.string()), v.null()])),
        status: v.optional(v.array(SubscriptionStatusQuerySchema)),
      }),
    )
    .output(v.object({ data: v.array(SubscriptionSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        include: v.optional(v.array(SubscriptionIncludeEnumSchema)),
        subscription_id: v.string(),
      }),
    )
    .output(v.object({ data: SubscriptionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscription_id: v.string(),
        customer_id: v.optional(
          v.pipe(
            CustomerIdSchema,
            v.description(
              'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
            ),
          ),
        ),
        address_id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description(
              'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
            ),
          ),
        ),
        business_id: v.optional(
          v.pipe(
            v.union([BusinessIdSchema, v.null()]),
            v.description(
              'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
            ),
          ),
        ),
        currency_code: v.optional(
          v.pipe(
            CurrencyCodeSchema,
            v.description(
              'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
            ),
          ),
        ),
        next_billed_at: v.optional(
          v.pipe(
            TimestampSchema,
            v.description(
              'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
            ),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.union([SubscriptionUpdateDiscountSchema, v.null()]),
            v.description(
              'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
            ),
          ),
        ),
        collection_mode: v.optional(
          v.pipe(
            CollectionModeSchema,
            v.description(
              'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
            ),
          ),
        ),
        billing_details: v.optional(
          v.pipe(
            v.union([BillingDetailsUpdateSchema, v.null()]),
            v.description(
              'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
            ),
          ),
        ),
        scheduled_change: v.optional(
          v.pipe(
            v.null(),
            v.description(
              "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
            ),
          ),
        ),
        items: v.optional(
          v.pipe(
            v.pipe(v.array(SubscriptionUpdateItemsSchema), v.minLength(1), v.maxLength(100)),
            v.description(
              'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
            ),
          ),
        ),
        custom_data: v.optional(
          v.pipe(
            v.union([CustomDataSchema, v.null()]),
            v.description('Your own structured key-value data.'),
          ),
        ),
        proration_billing_mode: v.optional(SubscriptionUpdateProrationBillingModeSchema),
        on_payment_failure: v.optional(SubscriptionOnPaymentFailureSchema, 'prevent_change'),
      }),
    )
    .output(v.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      v.object({
        subscription_id: v.string(),
        effective_from: v.optional(v.union([EffectiveFromSchema, v.null()]), 'next_billing_period'),
      }),
    )
    .output(v.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPause: t.procedure
    .input(
      v.object({
        subscription_id: v.string(),
        effective_from: v.optional(v.union([EffectiveFromSchema, v.null()]), 'next_billing_period'),
        resume_at: v.optional(
          v.pipe(
            v.union([TimestampSchema, v.null()]),
            v.description(
              'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
            ),
          ),
        ),
        on_resume: v.optional(SubscriptionOnResumeSchema, 'start_new_billing_period'),
      }),
    )
    .output(v.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResume: t.procedure
    .input(v.object({ subscription_id: v.string(), body: SubscriptionResumeSchema }))
    .output(v.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdActivate: t.procedure
    .input(v.object({ subscription_id: v.string() }))
    .output(v.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUpdatePaymentMethodTransaction: t.procedure
    .input(v.object({ subscription_id: v.string() }))
    .output(v.object({ data: SubscriptionTransactionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionIdPreview: t.procedure
    .input(
      v.object({
        subscription_id: v.string(),
        customer_id: v.optional(
          v.pipe(
            CustomerIdSchema,
            v.description(
              'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
            ),
          ),
        ),
        address_id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description(
              'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
            ),
          ),
        ),
        business_id: v.optional(
          v.pipe(
            v.union([BusinessIdSchema, v.null()]),
            v.description(
              'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
            ),
          ),
        ),
        currency_code: v.optional(
          v.pipe(
            CurrencyCodeSchema,
            v.description(
              'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
            ),
          ),
        ),
        next_billed_at: v.optional(
          v.pipe(
            TimestampSchema,
            v.description(
              'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
            ),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.union([SubscriptionUpdateDiscountSchema, v.null()]),
            v.description(
              'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
            ),
          ),
        ),
        collection_mode: v.optional(
          v.pipe(
            CollectionModeSchema,
            v.description(
              'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
            ),
          ),
        ),
        billing_details: v.optional(
          v.pipe(
            v.union([BillingDetailsUpdateSchema, v.null()]),
            v.description(
              'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
            ),
          ),
        ),
        scheduled_change: v.optional(
          v.pipe(
            v.null(),
            v.description(
              "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
            ),
          ),
        ),
        items: v.optional(
          v.pipe(
            v.pipe(v.array(SubscriptionUpdateItemsSchema), v.minLength(1), v.maxLength(100)),
            v.description(
              'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
            ),
          ),
        ),
        custom_data: v.optional(
          v.pipe(
            v.union([CustomDataSchema, v.null()]),
            v.description('Your own structured key-value data.'),
          ),
        ),
        proration_billing_mode: v.optional(SubscriptionUpdateProrationBillingModeSchema),
        on_payment_failure: v.optional(SubscriptionOnPaymentFailureSchema, 'prevent_change'),
      }),
    )
    .output(v.object({ data: SubscriptionPreviewSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCharge: t.procedure
    .input(
      v.object({
        subscription_id: v.string(),
        effective_from: v.pipe(
          EffectiveFromSchema,
          v.description('When one-time charges should be billed.'),
        ),
        items: v.pipe(
          v.pipe(v.array(SubscriptionChargeItemsSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
          ),
        ),
        on_payment_failure: v.optional(SubscriptionOnPaymentFailureSchema, 'prevent_change'),
      }),
    )
    .output(v.object({ data: SubscriptionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChargePreview: t.procedure
    .input(
      v.object({
        subscription_id: v.string(),
        effective_from: v.pipe(
          EffectiveFromSchema,
          v.description('When one-time charges should be billed.'),
        ),
        items: v.pipe(
          v.pipe(v.array(SubscriptionChargeItemsSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
          ),
        ),
        on_payment_failure: v.optional(SubscriptionOnPaymentFailureSchema, 'prevent_change'),
      }),
    )
    .output(v.object({ data: SubscriptionPreviewSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
