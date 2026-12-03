import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddressIdSchema,
  BillingDetailsCreateSchema,
  BillingDetailsUpdateSchema,
  BusinessIdSchema,
  CollectionModeSchema,
  CreatedAtSchema,
  CurrencyCodeSchema,
  CustomDataSchema,
  CustomerIdSchema,
  DiscountCustomSchema,
  DiscountIdSchema,
  DispositionSchema,
  GetInvoicePdfResponseSchema,
  MetaSchema,
  PaginatedMetaSchema,
  PublicTransactionOriginSchema,
  SubscriptionIdSchema,
  TimePeriodSchema,
  TimestampSchema,
  TransactionCheckoutCreateSchema,
  TransactionDetailsSchema,
  TransactionIdSchema,
  TransactionIncludeQuerySchema,
  TransactionIncludesSchema,
  TransactionItemCreateSchema,
  TransactionItemUpdateSchema,
  TransactionOriginQuerySchema,
  TransactionPaymentAttemptSchema,
  TransactionPreviewCreateSchema,
  TransactionPreviewSchema,
  TransactionReviseAddressSchema,
  TransactionReviseBusinessSchema,
  TransactionReviseCustomerSchema,
  TransactionSchema,
  TransactionStatusCreateSchema,
  TransactionStatusQuerySchema,
  TransactionStatusSchema,
  UpdatedAtSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(TransactionIncludeQuerySchema)),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          billed_at: Schema.optionalKey(Schema.String),
          collection_mode: Schema.optionalKey(CollectionModeSchema),
          created_at: Schema.optionalKey(Schema.String),
          customer_id: Schema.optionalKey(Schema.Array(Schema.String)),
          invoice_number: Schema.optionalKey(Schema.Array(Schema.String)),
          origin: Schema.optionalKey(Schema.Array(TransactionOriginQuerySchema)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.optionalKey(Schema.Array(TransactionStatusQuerySchema)),
          subscription_id: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]),
          ),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(30)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          updated_at: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(TransactionIncludesSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(TransactionIncludeQuerySchema)),
          id: Schema.optionalKey(TransactionIdSchema.annotate({ readOnly: true })),
          status: Schema.optionalKey(
            TransactionStatusCreateSchema.annotate({
              description:
                'Status of this transaction. You may set a transaction to `billed` when creating,\nor omit to let Paddle set the status. Transactions are created as `ready` if they have\nan `address_id`, `customer_id`, and `items`, otherwise they are created as `draft`.\n\nMarking as `billed` when creating is typically used when working with manually-collected\ntransactions as part of an invoicing workflow. Billed transactions cannot be updated, only canceled.',
            }),
          ),
          customer_id: Schema.optionalKey(
            Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.',
            }),
          ),
          address_id: Schema.optionalKey(
            Schema.Union([AddressIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.',
            }),
          ),
          business_id: Schema.optionalKey(
            Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`. ',
            }),
          ),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          currency_code: Schema.optionalKey(
            Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
              description:
                'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
            }),
          ),
          origin: Schema.optionalKey(PublicTransactionOriginSchema),
          subscription_id: Schema.optionalKey(
            Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
            }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
              jsonSchemaExamples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          invoice_number: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
              jsonSchemaExamples: ['123-45678'],
              readOnly: true,
            }),
          ),
          collection_mode: CollectionModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('automatic')),
          ).annotate({
            description:
              'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.',
          }),
          discount_id: Schema.optionalKey(
            Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Union([DiscountCustomSchema, Schema.Null]).annotate({
              description:
                'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
            }),
          ),
          billing_details: Schema.optionalKey(
            Schema.Union([BillingDetailsCreateSchema, Schema.Null]).annotate({
              description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
            }),
          ),
          billing_period: Schema.optionalKey(
            Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
              description:
                'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
            }),
          ),
          items: Schema.Array(TransactionItemCreateSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                "List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
            }),
          details: Schema.optionalKey(TransactionDetailsSchema.annotate({ readOnly: true })),
          payments: Schema.optionalKey(
            Schema.Array(TransactionPaymentAttemptSchema).annotate({
              description:
                'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
              readOnly: true,
            }),
          ),
          checkout: Schema.optionalKey(
            Schema.Union([TransactionCheckoutCreateSchema, Schema.Null]).annotate({
              description:
                'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema.annotate({ readOnly: true })),
          updated_at: Schema.optionalKey(UpdatedAtSchema.annotate({ readOnly: true })),
          billed_at: Schema.optionalKey(
            Schema.Union([TimestampSchema, Schema.Null]).annotate({
              description:
                "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: TransactionIncludesSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(TransactionIncludeQuerySchema)),
          transaction_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: TransactionIncludesSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransactionsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(TransactionIncludeQuerySchema)),
          transaction_id: Schema.String,
          id: Schema.optionalKey(TransactionIdSchema.annotate({ readOnly: true })),
          status: Schema.optionalKey(
            TransactionStatusSchema.annotate({
              description:
                'Status of this transaction. You may set a transaction to `billed` or `canceled`. Billed transactions cannot be updated, only canceled.\n\nFor manually-collected transactions, marking as `billed` is essentially issuing an invoice.\n\nYou can cancel transactions that are `draft`, `ready`, `billed`, or `past_due`, except transactions that Paddle created for a subscription and automatically-collected transactions that are `past_due`.',
            }),
          ),
          customer_id: Schema.optionalKey(
            Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
            }),
          ),
          address_id: Schema.optionalKey(
            Schema.Union([AddressIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
            }),
          ),
          business_id: Schema.optionalKey(
            Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
            }),
          ),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          currency_code: Schema.optionalKey(
            Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
              description:
                'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
            }),
          ),
          origin: Schema.optionalKey(PublicTransactionOriginSchema),
          subscription_id: Schema.optionalKey(
            Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
            }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
              jsonSchemaExamples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          invoice_number: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
              jsonSchemaExamples: ['123-45678'],
              readOnly: true,
            }),
          ),
          collection_mode: Schema.optionalKey(
            CollectionModeSchema.annotate({
              description:
                'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
            }),
          ),
          discount_id: Schema.optionalKey(
            Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Union([DiscountCustomSchema, Schema.Null]).annotate({
              description:
                'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
            }),
          ),
          billing_details: Schema.optionalKey(
            Schema.Union([BillingDetailsUpdateSchema, Schema.Null]).annotate({
              description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
            }),
          ),
          billing_period: Schema.optionalKey(
            Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
              description:
                'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(TransactionItemUpdateSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description:
                  'List of items on this transaction.\n\nWhen making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.\n\nInclude a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.',
              }),
          ),
          details: Schema.optionalKey(TransactionDetailsSchema.annotate({ readOnly: true })),
          payments: Schema.optionalKey(
            Schema.Array(TransactionPaymentAttemptSchema).annotate({
              description:
                'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
              readOnly: true,
            }),
          ),
          checkout: Schema.optionalKey(
            Schema.Union([TransactionCheckoutCreateSchema, Schema.Null]).annotate({
              description:
                'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema.annotate({ readOnly: true })),
          updated_at: Schema.optionalKey(UpdatedAtSchema.annotate({ readOnly: true })),
          billed_at: Schema.optionalKey(
            Schema.Union([TimestampSchema, Schema.Null]).annotate({
              description:
                "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: TransactionIncludesSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsPreview: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionPreviewCreateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: TransactionPreviewSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsTransactionIdRevise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.String,
          customer: Schema.optionalKey(
            TransactionReviseCustomerSchema.annotate({
              description: 'Revised customer information for this transaction.',
            }),
          ),
          business: Schema.optionalKey(
            TransactionReviseBusinessSchema.annotate({
              description: 'Revised business information for this transaction.',
            }),
          ),
          address: Schema.optionalKey(
            TransactionReviseAddressSchema.annotate({
              description: 'Revised address information for this transaction.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: TransactionSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsTransactionIdInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.String,
          disposition: DispositionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('attachment')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInvoicePdfResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
