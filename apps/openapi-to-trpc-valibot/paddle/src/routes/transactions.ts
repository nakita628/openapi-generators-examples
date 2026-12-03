import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        include: v.optional(v.array(TransactionIncludeQuerySchema)),
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        billed_at: v.optional(v.string()),
        collection_mode: v.optional(CollectionModeSchema),
        created_at: v.optional(v.string()),
        customer_id: v.optional(v.array(v.string())),
        invoice_number: v.optional(v.array(v.string())),
        origin: v.optional(v.array(TransactionOriginQuerySchema)),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(v.array(TransactionStatusQuerySchema)),
        subscription_id: v.optional(v.union([v.array(v.string()), v.null()])),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(30)), 30),
        updated_at: v.optional(v.string()),
      }),
    )
    .output(v.object({ data: v.array(TransactionIncludesSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactions: t.procedure
    .input(
      v.object({
        include: v.optional(v.array(TransactionIncludeQuerySchema)),
        id: v.optional(v.pipe(TransactionIdSchema, v.metadata({ readOnly: true }))),
        status: v.optional(
          v.pipe(
            TransactionStatusCreateSchema,
            v.description(
              'Status of this transaction. You may set a transaction to `billed` when creating,\nor omit to let Paddle set the status. Transactions are created as `ready` if they have\nan `address_id`, `customer_id`, and `items`, otherwise they are created as `draft`.\n\nMarking as `billed` when creating is typically used when working with manually-collected\ntransactions as part of an invoicing workflow. Billed transactions cannot be updated, only canceled.',
            ),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
            v.union([CustomerIdSchema, v.null()]),
            v.description(
              'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.',
            ),
          ),
        ),
        address_id: v.optional(
          v.pipe(
            v.union([AddressIdSchema, v.null()]),
            v.description(
              'Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.',
            ),
          ),
        ),
        business_id: v.optional(
          v.pipe(
            v.union([BusinessIdSchema, v.null()]),
            v.description(
              'Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`. ',
            ),
          ),
        ),
        custom_data: v.optional(
          v.pipe(
            v.union([CustomDataSchema, v.null()]),
            v.description('Your own structured key-value data.'),
          ),
        ),
        currency_code: v.optional(
          v.pipe(
            v.union([CurrencyCodeSchema, v.null()]),
            v.description(
              'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
            ),
          ),
        ),
        origin: v.optional(PublicTransactionOriginSchema),
        subscription_id: v.optional(
          v.pipe(
            v.union([SubscriptionIdSchema, v.null()]),
            v.description(
              'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
            ),
          ),
        ),
        invoice_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
            ),
            v.metadata({
              examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
              deprecated: true,
              readOnly: true,
            }),
          ),
        ),
        invoice_number: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
            ),
            v.metadata({ examples: ['123-45678'], readOnly: true }),
          ),
        ),
        collection_mode: v.pipe(
          v.optional(CollectionModeSchema, 'automatic'),
          v.description(
            'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.',
          ),
        ),
        discount_id: v.optional(
          v.pipe(
            v.union([DiscountIdSchema, v.null()]),
            v.description(
              'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
            ),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.union([DiscountCustomSchema, v.null()]),
            v.description(
              'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
            ),
          ),
        ),
        billing_details: v.optional(
          v.pipe(
            v.union([BillingDetailsCreateSchema, v.null()]),
            v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
          ),
        ),
        billing_period: v.optional(
          v.pipe(
            v.union([TimePeriodSchema, v.null()]),
            v.description(
              'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
            ),
          ),
        ),
        items: v.pipe(
          v.pipe(v.array(TransactionItemCreateSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            "List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
          ),
        ),
        details: v.optional(v.pipe(TransactionDetailsSchema, v.metadata({ readOnly: true }))),
        payments: v.optional(
          v.pipe(
            v.array(TransactionPaymentAttemptSchema),
            v.description(
              'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        checkout: v.optional(
          v.pipe(
            v.union([TransactionCheckoutCreateSchema, v.null()]),
            v.description(
              'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
            ),
          ),
        ),
        created_at: v.optional(v.pipe(CreatedAtSchema, v.metadata({ readOnly: true }))),
        updated_at: v.optional(v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true }))),
        billed_at: v.optional(
          v.pipe(
            v.union([TimestampSchema, v.null()]),
            v.description(
              "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.object({ data: TransactionIncludesSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsTransactionId: t.procedure
    .input(
      v.object({
        include: v.optional(v.array(TransactionIncludeQuerySchema)),
        transaction_id: v.string(),
      }),
    )
    .output(v.object({ data: TransactionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransactionsTransactionId: t.procedure
    .input(
      v.object({
        include: v.optional(v.array(TransactionIncludeQuerySchema)),
        transaction_id: v.string(),
        id: v.optional(v.pipe(TransactionIdSchema, v.metadata({ readOnly: true }))),
        status: v.optional(
          v.pipe(
            TransactionStatusSchema,
            v.description(
              'Status of this transaction. You may set a transaction to `billed` or `canceled`. Billed transactions cannot be updated, only canceled.\n\nFor manually-collected transactions, marking as `billed` is essentially issuing an invoice.\n\nYou can cancel transactions that are `draft`, `ready`, `billed`, or `past_due`, except transactions that Paddle created for a subscription and automatically-collected transactions that are `past_due`.',
            ),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
            v.union([CustomerIdSchema, v.null()]),
            v.description(
              'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
            ),
          ),
        ),
        address_id: v.optional(
          v.pipe(
            v.union([AddressIdSchema, v.null()]),
            v.description(
              'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
            ),
          ),
        ),
        business_id: v.optional(
          v.pipe(
            v.union([BusinessIdSchema, v.null()]),
            v.description(
              'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
            ),
          ),
        ),
        custom_data: v.optional(
          v.pipe(
            v.union([CustomDataSchema, v.null()]),
            v.description('Your own structured key-value data.'),
          ),
        ),
        currency_code: v.optional(
          v.pipe(
            v.union([CurrencyCodeSchema, v.null()]),
            v.description(
              'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
            ),
          ),
        ),
        origin: v.optional(PublicTransactionOriginSchema),
        subscription_id: v.optional(
          v.pipe(
            v.union([SubscriptionIdSchema, v.null()]),
            v.description(
              'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
            ),
          ),
        ),
        invoice_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
            ),
            v.metadata({
              examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
              deprecated: true,
              readOnly: true,
            }),
          ),
        ),
        invoice_number: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
            ),
            v.metadata({ examples: ['123-45678'], readOnly: true }),
          ),
        ),
        collection_mode: v.optional(
          v.pipe(
            CollectionModeSchema,
            v.description(
              'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
            ),
          ),
        ),
        discount_id: v.optional(
          v.pipe(
            v.union([DiscountIdSchema, v.null()]),
            v.description(
              'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
            ),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.union([DiscountCustomSchema, v.null()]),
            v.description(
              'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
            ),
          ),
        ),
        billing_details: v.optional(
          v.pipe(
            v.union([BillingDetailsUpdateSchema, v.null()]),
            v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
          ),
        ),
        billing_period: v.optional(
          v.pipe(
            v.union([TimePeriodSchema, v.null()]),
            v.description(
              'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
            ),
          ),
        ),
        items: v.optional(
          v.pipe(
            v.pipe(v.array(TransactionItemUpdateSchema), v.minLength(1), v.maxLength(100)),
            v.description(
              'List of items on this transaction.\n\nWhen making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.\n\nInclude a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.',
            ),
          ),
        ),
        details: v.optional(v.pipe(TransactionDetailsSchema, v.metadata({ readOnly: true }))),
        payments: v.optional(
          v.pipe(
            v.array(TransactionPaymentAttemptSchema),
            v.description(
              'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        checkout: v.optional(
          v.pipe(
            v.union([TransactionCheckoutCreateSchema, v.null()]),
            v.description(
              'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
            ),
          ),
        ),
        created_at: v.optional(v.pipe(CreatedAtSchema, v.metadata({ readOnly: true }))),
        updated_at: v.optional(v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true }))),
        billed_at: v.optional(
          v.pipe(
            v.union([TimestampSchema, v.null()]),
            v.description(
              "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.object({ data: TransactionIncludesSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsPreview: t.procedure
    .input(TransactionPreviewCreateSchema)
    .output(v.object({ data: TransactionPreviewSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsTransactionIdRevise: t.procedure
    .input(
      v.object({
        transaction_id: v.string(),
        customer: v.optional(
          v.pipe(
            TransactionReviseCustomerSchema,
            v.description('Revised customer information for this transaction.'),
          ),
        ),
        business: v.optional(
          v.pipe(
            TransactionReviseBusinessSchema,
            v.description('Revised business information for this transaction.'),
          ),
        ),
        address: v.optional(
          v.pipe(
            TransactionReviseAddressSchema,
            v.description('Revised address information for this transaction.'),
          ),
        ),
      }),
    )
    .output(v.object({ data: TransactionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsTransactionIdInvoice: t.procedure
    .input(
      v.object({
        transaction_id: v.string(),
        disposition: v.optional(DispositionSchema, 'attachment'),
      }),
    )
    .output(GetInvoicePdfResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
