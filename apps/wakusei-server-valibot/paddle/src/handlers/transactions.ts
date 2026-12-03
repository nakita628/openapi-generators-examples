import { os } from '@orpc/server'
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

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'List transactions',
    description:
      'Returns a paginated list of transactions. Use the query parameters to page through results.\n\nUse the `include` parameter to include related entities in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TransactionIncludeQuerySchema),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      after: v.optional(v.string()),
      billed_at: v.optional(v.string()),
      collection_mode: v.optional(CollectionModeSchema),
      created_at: v.optional(v.string()),
      customer_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      invoice_number: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      origin: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TransactionOriginQuerySchema),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TransactionStatusQuerySchema),
        ),
      ),
      subscription_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(30),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      updated_at: v.optional(v.string()),
    }),
  )
  .output(v.object({ data: v.array(TransactionIncludesSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactions = os
  .route({
    method: 'POST',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'Create a transaction',
    description:
      "Creates a new transaction.\n\nTransactions are typically created with the status of `draft` or `ready` initially:\n\n* Draft transactions have `items` against them, but don't have all of the required fields for billing. Paddle creates draft transactions automatically when a checkout is opened.\n* Paddle automatically marks transactions as `ready` when all of the required fields are present for billing. This includes `customer_id` and `address_id` for automatically-collected transactions, and `billing_details` for manually-collected transactions.\n\nThe `collection_mode` against a transaction determines how Paddle tries to collect for payment:\n\n* Manually-collected transactions are for sales-assisted billing. Paddle sends an invoice to your customer when a transaction is `billed`. Payment is often by wire transfer.\n* Automatically-collected transactions are for self-serve checkouts. You may pass the transaction to a checkout or use the returned `checkout.url` to collect for payment.\n\nWhen a manually-collected transaction is marked as `billed` or an automatically-collected transaction is `completed`, Paddle automatically creates a related subscription for the items on the transaction.\n\nIf successful, your response includes a copy of the new transaction entity.\n\nUse the `include` parameter to include related entities in the response.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TransactionIncludeQuerySchema),
        ),
      ),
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
      collection_mode: v.optional(
        v.pipe(
          v.optional(CollectionModeSchema, 'automatic'),
          v.description(
            'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsTransactionId = os
  .route({
    method: 'GET',
    path: '/transactions/{transaction_id}',
    tags: ['Transactions'],
    summary: 'Get a transaction',
    description:
      'Returns a transaction using its ID.\n\nUse the `include` parameter to include related entities in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      transaction_id: v.string(),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TransactionIncludeQuerySchema),
        ),
      ),
    }),
  )
  .output(v.object({ data: TransactionIncludesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransactionsTransactionId = os
  .route({
    method: 'PATCH',
    path: '/transactions/{transaction_id}',
    tags: ['Transactions'],
    summary: 'Update a transaction',
    description:
      "Updates a transaction using its ID.\n\nYou can update transactions that are `draft` or `ready`. `billed` and `completed` transactions are considered records for tax and legal purposes, so they can't be changed. You can either:\n\n* Create [an adjustment](https://developer.paddle.com/api-reference/adjustments/overview) to record a refund or credit for a transaction.\n* Cancel a `billed` transaction by sending a PATCH request to set `status` to `canceled`.\n\nYou can cancel transactions that are `draft`, `ready`, `billed`, or `past_due`. When canceling, only include `status` in your request. You can't use the API to cancel transactions that Paddle created for a subscription, where `origin` starts with `subscription_`, or automatically-collected transactions that are `past_due`. Cancel transactions created for a subscription using the Paddle dashboard.\n\nThe transaction `status` may only be set to `billed` or `canceled`. Other statuses are set automatically by Paddle. Set a manually-collected transaction to `billed` to mark it as finalized. This is essentially issuing an invoice. At this point, it becomes a legal record so you can't make changes to it, only cancel it. Paddle automatically assigns an invoice number, creates [a related subscription](https://developer.paddle.com/api-reference/subscriptions/overview), and sends it to your customer.\n\nWhen making changes to items on a transaction, send the complete list of items that you'd like to be on a transaction — including existing items. For each item, send an object containing `price_id` and `quantity`. Paddle responds with the full `price` object for each item. See: [Work with lists](https://developer.paddle.com/api-reference/about/lists)\n\nIf successful, your response includes a copy of the updated transaction entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      transaction_id: v.string(),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TransactionIncludeQuerySchema),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsPreview = os
  .route({
    method: 'POST',
    path: '/transactions/preview',
    tags: ['Transactions'],
    summary: 'Preview a transaction',
    description:
      "Previews a transaction without creating a transaction entity. Typically used for creating more advanced, dynamic pricing pages where users can build their own plans.\n\nConsider using [the preview prices operation](https://developer.paddle.com/api-reference/pricing-preview/preview-prices) for simpler pricing pages.\n\nYou can provide location information when previewing a transaction. You must provide this if you want Paddle to calculate tax or [automatically localize prices](https://developer.paddle.com/build/products/offer-localized-pricing). You can provide one of:\n\n* `customer_ip_address`: Paddle fetches location using the IP address to calculate totals.\n* `address`: Paddle uses the country and ZIP code (where supplied) to calculate totals.\n* `customer_id`, `address_id`, `business_id`: Paddle uses existing customer data to calculate totals. Typically used for logged-in customers.\n\nWhen supplying items, you can exclude items from the total calculation using the `include_in_totals` boolean.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set `ignore_trials` to `true` to ignore trial periods against prices for transaction preview calculations.\n\nIf successful, your response includes the data you sent with a `details` object that includes totals for the supplied prices.\n\nTransaction previews don't create transactions, so no `id` is returned.",
    successDescription: 'The request has succeeded.',
  })
  .input(TransactionPreviewCreateSchema)
  .output(v.object({ data: TransactionPreviewSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsTransactionIdRevise = os
  .route({
    method: 'POST',
    path: '/transactions/{transaction_id}/revise',
    tags: ['Transactions'],
    summary: 'Revise customer information on a billed or completed transaction',
    description:
      "Revises customer information for a billed or completed transaction.\n\nRevise a transaction to rectify incorrect customer, address, or business information on invoice documents generated by Paddle.\n\nYou can revise transaction details that don't impact the tax rates on a transaction. This includes:\n\n* Customer name\n* Business name and tax or VAT number (`tax_identifier`)\n* Address details, apart from the country\n\nYou can't remove a valid tax or VAT number, only replace it with another valid one. If a valid tax or VAT number is added, Paddle automatically creates an adjustment to refund any tax where applicable.\n\nTransactions can only be revised once.\n\nIf successful, your response includes a copy of the transaction entity. [Get a transaction](https://developer.paddle.com/api-reference/transactions/get-transaction) using the `include` parameter with the `customer`, `address`, and `business` values to see the revised customer information.\n\nOnly the customer information for this transaction is updated. The related customer, address, and business entities aren't updated.",
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsTransactionIdInvoice = os
  .route({
    method: 'GET',
    path: '/transactions/{transaction_id}/invoice',
    tags: ['Transactions'],
    summary: 'Get a PDF invoice for a transaction',
    description:
      "Returns a link to an invoice PDF for a transaction.\n\nInvoice PDFs are available for both automatically and manually-collected transactions:\n\n* The PDF for manually-collected transactions includes payment terms, purchase order number, and notes for your customer. It's a demand for payment from your customer. It's available for transactions that are `billed` or `completed`.\n* The PDF for automatically-collected transactions lets your customer know that payment was taken successfully. Customers may require this for for tax-reporting purposes. It's available for transactions that are `completed`.\n\nInvoice PDFs aren't available for zero-value transactions.\n\nThe link returned is not a permanent link. It expires after an hour.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      transaction_id: v.string(),
      disposition: v.optional(v.optional(DispositionSchema, 'attachment')),
    }),
  )
  .output(GetInvoicePdfResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
