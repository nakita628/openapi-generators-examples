import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: SubscriptionIdSchema,
          action: Schema.optionalKey(Schema.Array(SubscriptionHistoryActionQuerySchema)),
          source: Schema.optionalKey(Schema.Array(SubscriptionHistorySourceQuerySchema)),
          actor_type: Schema.optionalKey(Schema.Array(SubscriptionHistoryActorTypeQuerySchema)),
          actor_id: Schema.optionalKey(Schema.Array(Schema.String)),
          reason: Schema.optionalKey(Schema.Array(SubscriptionHistoryReasonQuerySchema)),
          occurred_at: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(SubscriptionHistorySchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          address_id: Schema.optionalKey(Schema.Array(Schema.String)),
          collection_mode: Schema.optionalKey(CollectionModeQuerySchema),
          customer_id: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          price_id: Schema.optionalKey(Schema.Array(Schema.String)),
          scheduled_change_action: Schema.optionalKey(
            Schema.Array(ScheduledChangeActionQuerySchema),
          ),
          next_billed_at: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]),
          ),
          status: Schema.optionalKey(Schema.Array(SubscriptionStatusQuerySchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(SubscriptionSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(SubscriptionIncludeEnumSchema)),
          subscription_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: SubscriptionIncludesSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String,
          customer_id: Schema.optionalKey(
            CustomerIdSchema.annotate({
              description:
                'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
            }),
          ),
          address_id: Schema.optionalKey(
            AddressIdSchema.annotate({
              description:
                'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
            }),
          ),
          business_id: Schema.optionalKey(
            Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
            }),
          ),
          currency_code: Schema.optionalKey(
            CurrencyCodeSchema.annotate({
              description:
                'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
            }),
          ),
          next_billed_at: Schema.optionalKey(
            TimestampSchema.annotate({
              description:
                'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Union([SubscriptionUpdateDiscountSchema, Schema.Null]).annotate({
              description:
                'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
            }),
          ),
          collection_mode: Schema.optionalKey(
            CollectionModeSchema.annotate({
              description:
                'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
            }),
          ),
          billing_details: Schema.optionalKey(
            Schema.Union([BillingDetailsUpdateSchema, Schema.Null]).annotate({
              description:
                'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
            }),
          ),
          scheduled_change: Schema.optionalKey(
            Schema.Null.annotate({
              description:
                "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(SubscriptionUpdateItemsSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description:
                  'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
              }),
          ),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          proration_billing_mode: Schema.optionalKey(SubscriptionUpdateProrationBillingModeSchema),
          on_payment_failure: SubscriptionOnPaymentFailureSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('prevent_change')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String,
          effective_from: Schema.Union([EffectiveFromSchema, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('next_billing_period')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String,
          effective_from: Schema.Union([EffectiveFromSchema, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('next_billing_period')),
          ),
          resume_at: Schema.optionalKey(
            Schema.Union([TimestampSchema, Schema.Null]).annotate({
              description:
                'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
            }),
          ),
          on_resume: SubscriptionOnResumeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('start_new_billing_period')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscription_id: Schema.String, body: SubscriptionResumeSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUpdatePaymentMethodTransaction: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: SubscriptionTransactionIncludesSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String,
          customer_id: Schema.optionalKey(
            CustomerIdSchema.annotate({
              description:
                'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
            }),
          ),
          address_id: Schema.optionalKey(
            AddressIdSchema.annotate({
              description:
                'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
            }),
          ),
          business_id: Schema.optionalKey(
            Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
            }),
          ),
          currency_code: Schema.optionalKey(
            CurrencyCodeSchema.annotate({
              description:
                'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
            }),
          ),
          next_billed_at: Schema.optionalKey(
            TimestampSchema.annotate({
              description:
                'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Union([SubscriptionUpdateDiscountSchema, Schema.Null]).annotate({
              description:
                'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
            }),
          ),
          collection_mode: Schema.optionalKey(
            CollectionModeSchema.annotate({
              description:
                'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
            }),
          ),
          billing_details: Schema.optionalKey(
            Schema.Union([BillingDetailsUpdateSchema, Schema.Null]).annotate({
              description:
                'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
            }),
          ),
          scheduled_change: Schema.optionalKey(
            Schema.Null.annotate({
              description:
                "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(SubscriptionUpdateItemsSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description:
                  'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
              }),
          ),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          proration_billing_mode: Schema.optionalKey(SubscriptionUpdateProrationBillingModeSchema),
          on_payment_failure: SubscriptionOnPaymentFailureSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('prevent_change')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: SubscriptionPreviewSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCharge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String,
          effective_from: EffectiveFromSchema.annotate({
            description: 'When one-time charges should be billed.',
          }),
          items: Schema.Array(SubscriptionChargeItemsSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
            }),
          on_payment_failure: SubscriptionOnPaymentFailureSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('prevent_change')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChargePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String,
          effective_from: EffectiveFromSchema.annotate({
            description: 'When one-time charges should be billed.',
          }),
          items: Schema.Array(SubscriptionChargeItemsSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
            }),
          on_payment_failure: SubscriptionOnPaymentFailureSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('prevent_change')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: SubscriptionPreviewSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
