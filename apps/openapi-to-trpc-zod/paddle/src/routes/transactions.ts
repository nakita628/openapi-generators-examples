import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        include: z.array(TransactionIncludeQuerySchema).exactOptional(),
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        billed_at: z.string().exactOptional(),
        collection_mode: CollectionModeSchema.exactOptional(),
        created_at: z.string().exactOptional(),
        customer_id: z.array(z.string()).exactOptional(),
        invoice_number: z.array(z.string()).exactOptional(),
        origin: z.array(TransactionOriginQuerySchema).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z.array(TransactionStatusQuerySchema).exactOptional(),
        subscription_id: z.union([z.array(z.string()), z.null()]).exactOptional(),
        per_page: z.int().max(30).default(30).exactOptional(),
        updated_at: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TransactionIncludesSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactions: t.procedure
    .input(
      z.object({
        include: z.array(TransactionIncludeQuerySchema).exactOptional(),
        id: TransactionIdSchema.meta({ readOnly: true }).exactOptional(),
        status: TransactionStatusCreateSchema.meta({
          description:
            'Status of this transaction. You may set a transaction to `billed` when creating,\nor omit to let Paddle set the status. Transactions are created as `ready` if they have\nan `address_id`, `customer_id`, and `items`, otherwise they are created as `draft`.\n\nMarking as `billed` when creating is typically used when working with manually-collected\ntransactions as part of an invoicing workflow. Billed transactions cannot be updated, only canceled.',
        }).exactOptional(),
        customer_id: z
          .union([CustomerIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.',
          })
          .exactOptional(),
        address_id: z
          .union([AddressIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.',
          })
          .exactOptional(),
        business_id: z
          .union([BusinessIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`. ',
          })
          .exactOptional(),
        custom_data: z
          .union([CustomDataSchema, z.null()])
          .meta({ description: 'Your own structured key-value data.' })
          .exactOptional(),
        currency_code: z
          .union([CurrencyCodeSchema, z.null()])
          .meta({
            description:
              'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
          })
          .exactOptional(),
        origin: PublicTransactionOriginSchema.exactOptional(),
        subscription_id: z
          .union([SubscriptionIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
          })
          .exactOptional(),
        invoice_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
            examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        invoice_number: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
            examples: ['123-45678'],
            readOnly: true,
          })
          .exactOptional(),
        collection_mode: CollectionModeSchema.default('automatic')
          .meta({
            description:
              'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.',
          })
          .exactOptional(),
        discount_id: z
          .union([DiscountIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
          })
          .exactOptional(),
        discount: z
          .union([DiscountCustomSchema, z.null()])
          .meta({
            description:
              'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
          })
          .exactOptional(),
        billing_details: z
          .union([BillingDetailsCreateSchema, z.null()])
          .meta({
            description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
          })
          .exactOptional(),
        billing_period: z
          .union([TimePeriodSchema, z.null()])
          .meta({
            description:
              'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
          })
          .exactOptional(),
        items: z
          .array(TransactionItemCreateSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              "List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
          }),
        details: TransactionDetailsSchema.meta({ readOnly: true }).exactOptional(),
        payments: z
          .array(TransactionPaymentAttemptSchema)
          .meta({
            description:
              'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
            readOnly: true,
          })
          .exactOptional(),
        checkout: z
          .union([TransactionCheckoutCreateSchema, z.null()])
          .meta({
            description:
              'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
          })
          .exactOptional(),
        created_at: CreatedAtSchema.meta({ readOnly: true }).exactOptional(),
        updated_at: UpdatedAtSchema.meta({ readOnly: true }).exactOptional(),
        billed_at: z
          .union([TimestampSchema, z.null()])
          .meta({
            description:
              "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TransactionIncludesSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsTransactionId: t.procedure
    .input(
      z.object({
        include: z.array(TransactionIncludeQuerySchema).exactOptional(),
        transaction_id: z.string(),
      }),
    )
    .output(z.object({ data: TransactionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransactionsTransactionId: t.procedure
    .input(
      z.object({
        include: z.array(TransactionIncludeQuerySchema).exactOptional(),
        transaction_id: z.string(),
        id: TransactionIdSchema.meta({ readOnly: true }).exactOptional(),
        status: TransactionStatusSchema.meta({
          description:
            'Status of this transaction. You may set a transaction to `billed` or `canceled`. Billed transactions cannot be updated, only canceled.\n\nFor manually-collected transactions, marking as `billed` is essentially issuing an invoice.\n\nYou can cancel transactions that are `draft`, `ready`, `billed`, or `past_due`, except transactions that Paddle created for a subscription and automatically-collected transactions that are `past_due`.',
        }).exactOptional(),
        customer_id: z
          .union([CustomerIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
          })
          .exactOptional(),
        address_id: z
          .union([AddressIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
          })
          .exactOptional(),
        business_id: z
          .union([BusinessIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
          })
          .exactOptional(),
        custom_data: z
          .union([CustomDataSchema, z.null()])
          .meta({ description: 'Your own structured key-value data.' })
          .exactOptional(),
        currency_code: z
          .union([CurrencyCodeSchema, z.null()])
          .meta({
            description:
              'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
          })
          .exactOptional(),
        origin: PublicTransactionOriginSchema.exactOptional(),
        subscription_id: z
          .union([SubscriptionIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
          })
          .exactOptional(),
        invoice_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
            examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        invoice_number: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
            examples: ['123-45678'],
            readOnly: true,
          })
          .exactOptional(),
        collection_mode: CollectionModeSchema.meta({
          description:
            'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
        }).exactOptional(),
        discount_id: z
          .union([DiscountIdSchema, z.null()])
          .meta({
            description:
              'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
          })
          .exactOptional(),
        discount: z
          .union([DiscountCustomSchema, z.null()])
          .meta({
            description:
              'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
          })
          .exactOptional(),
        billing_details: z
          .union([BillingDetailsUpdateSchema, z.null()])
          .meta({
            description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
          })
          .exactOptional(),
        billing_period: z
          .union([TimePeriodSchema, z.null()])
          .meta({
            description:
              'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
          })
          .exactOptional(),
        items: z
          .array(TransactionItemUpdateSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'List of items on this transaction.\n\nWhen making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.\n\nInclude a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.',
          })
          .exactOptional(),
        details: TransactionDetailsSchema.meta({ readOnly: true }).exactOptional(),
        payments: z
          .array(TransactionPaymentAttemptSchema)
          .meta({
            description:
              'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
            readOnly: true,
          })
          .exactOptional(),
        checkout: z
          .union([TransactionCheckoutCreateSchema, z.null()])
          .meta({
            description:
              'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
          })
          .exactOptional(),
        created_at: CreatedAtSchema.meta({ readOnly: true }).exactOptional(),
        updated_at: UpdatedAtSchema.meta({ readOnly: true }).exactOptional(),
        billed_at: z
          .union([TimestampSchema, z.null()])
          .meta({
            description:
              "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TransactionIncludesSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsPreview: t.procedure
    .input(TransactionPreviewCreateSchema)
    .output(z.object({ data: TransactionPreviewSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsTransactionIdRevise: t.procedure
    .input(
      z.object({
        transaction_id: z.string(),
        customer: TransactionReviseCustomerSchema.meta({
          description: 'Revised customer information for this transaction.',
        }).exactOptional(),
        business: TransactionReviseBusinessSchema.meta({
          description: 'Revised business information for this transaction.',
        }).exactOptional(),
        address: TransactionReviseAddressSchema.meta({
          description: 'Revised address information for this transaction.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ data: TransactionSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsTransactionIdInvoice: t.procedure
    .input(
      z.object({
        transaction_id: z.string(),
        disposition: DispositionSchema.default('attachment').exactOptional(),
      }),
    )
    .output(GetInvoicePdfResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
