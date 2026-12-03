import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InvoiceItemSchema,
  InvoiceSchema,
  InvoiceTimelineSchema,
  InvoiceTransactionAllocationSchema,
  PlanEmbedSchema,
  ProductEmbedSchema,
  ProductLinkSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TimelineExtraDataSchema,
} from '../components'

export const getInvoices = os
  .route({
    method: 'GET',
    path: '/invoices',
    tags: ['Invoices'],
    summary: 'Retrieve a list of invoices',
    description: 'Retrieve a list of invoices.\n',
    successDescription: 'A list of invoices was retrieved successfully.',
  })
  .input(
    v.object({
      filter: v.optional(v.string()),
      sort: v.optional(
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      q: v.optional(v.string()),
      expand: v.optional(v.string()),
    }),
  )
  .output(v.array(InvoiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoices = os
  .route({
    method: 'POST',
    path: '/invoices',
    tags: ['Invoices'],
    summary: 'Create an invoice',
    description: 'Create an invoice.\n',
    successStatus: 201,
    successDescription: 'Invoice was created.',
  })
  .input(InvoiceSchema)
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesId = os
  .route({
    method: 'GET',
    path: '/invoices/{id}',
    tags: ['Invoices'],
    summary: 'Retrieve an invoice',
    description: 'Retrieve an invoice with specified identifier string.\n',
    successDescription: 'Invoice was retrieved successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      expand: v.optional(v.string()),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoicesId = os
  .route({
    method: 'PUT',
    path: '/invoices/{id}',
    tags: ['Invoices'],
    summary: 'Create or update an invoice with predefined ID',
    description: 'Create or update an invoice with predefined identifier string.\n',
    successDescription: 'Invoice was updated.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesIdAbandon = os
  .route({
    method: 'POST',
    path: '/invoices/{id}/abandon',
    tags: ['Invoices'],
    summary: 'Abandon an invoice',
    description: 'Abandon an invoice with specified identifier string.\n',
    successStatus: 201,
    successDescription: 'Invoice was abandoned successfully.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesIdIssue = os
  .route({
    method: 'POST',
    path: '/invoices/{id}/issue',
    tags: ['Invoices'],
    summary: 'Issue an invoice',
    description:
      'Issue an invoice with specified identifier string. It must be in `draft` status.\n',
    successStatus: 201,
    successDescription: 'Invoice was issued successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      dueTime: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Invoice due time. Will be set same as `issuedTime` if `null` or omitted.'),
        ),
      ),
      issuedTime: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Invoice issued time. Will be issued immediately if `null` or omitted.'),
        ),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesIdItems = os
  .route({
    method: 'GET',
    path: '/invoices/{id}/items',
    tags: ['Invoices'],
    summary: 'Retrieve invoice items',
    description: 'Retrieve an invoice items with specified invoice identifier string.\n',
    successDescription: 'Invoice items were retrieved successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(v.array(InvoiceItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesIdItems = os
  .route({
    method: 'POST',
    path: '/invoices/{id}/items',
    tags: ['Invoices'],
    summary: 'Create an invoice item',
    description: 'Create an invoice item.\n',
    successStatus: 201,
    successDescription: 'InvoiceItem was created.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _embedded: v.optional(
        v.pipe(
          v.pipe(v.array(v.union([ProductEmbedSchema, PlanEmbedSchema])), v.minLength(1)),
          v.description(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(v.union([SelfLinkSchema, ProductLinkSchema])), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      createdTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('Invoice item created time.')),
      ),
      description: v.optional(v.pipe(v.string(), v.description("Invoice item's description."))),
      discountAmount: v.optional(
        v.pipe(
          v.number(),
          v.description('Invoice item discount amount.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      periodEndTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('End time.'),
        ),
      ),
      periodNumber: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Invoice item subscription order period number.'),
        ),
      ),
      periodStartTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Start time.'),
        ),
      ),
      price: v.optional(
        v.pipe(
          v.number(),
          v.description("Invoice item's total price."),
          v.metadata({ readOnly: true }),
        ),
      ),
      productId: v.optional(v.pipe(ResourceIdSchema, v.description("The product's ID."))),
      quantity: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description("Invoice item's quantity.")),
      ),
      type: v.pipe(v.picklist(['debit', 'credit']), v.description("Invoice item's type.")),
      unitPrice: v.pipe(v.number(), v.description("Invoice item's price.")),
      updatedTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('Invoice item updated time.')),
      ),
    }),
  )
  .output(InvoiceItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesIdRecalculate = os
  .route({
    method: 'POST',
    path: '/invoices/{id}/recalculate',
    tags: ['Invoices'],
    summary: 'Recalculate an invoice',
    description:
      'Recalculate an invoice with specified identifier string.\nIt will recalculate shipping rates, taxes, discounts. It is useful when coupon was revoked or customer redeemed coupon after invoice was issued and you want to apply it to this invoice.\n',
    successStatus: 201,
    successDescription: 'Invoice was recalculated successfully.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesIdReissue = os
  .route({
    method: 'POST',
    path: '/invoices/{id}/reissue',
    tags: ['Invoices'],
    summary: 'Reissue an invoice',
    description:
      'Reissue an invoice with specified identifier string. It must be issued. (status must be `unpaid` or `past-due`).\n',
    successStatus: 201,
    successDescription: 'Invoice was reissued successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      dueTime: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Invoice due time. Will be set as current date-time if `null` or omitted.'),
        ),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesIdTimeline = os
  .route({
    method: 'GET',
    path: '/invoices/{id}/timeline',
    tags: ['Invoices'],
    summary: 'Retrieve a list of invoice timeline messages',
    description: 'Retrieve a list of invoice timeline messages.\n',
    successDescription: 'A list of invoice timeline messages was retrieved successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      sort: v.optional(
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
      q: v.optional(v.string()),
    }),
  )
  .output(v.array(InvoiceTimelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesIdTimeline = os
  .route({
    method: 'POST',
    path: '/invoices/{id}/timeline',
    tags: ['Invoices'],
    summary: 'Create an invoice Timeline comment',
    description: 'Create an invoice Timeline comment.\n',
    successStatus: 201,
    successDescription: 'Invoice Timeline comment was created.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      extraData: v.optional(TimelineExtraDataSchema),
      message: v.optional(
        v.pipe(v.string(), v.description('The message that describes the message details.')),
      ),
      occurredTime: v.optional(
        v.pipe(
          ServerTimestampSchema,
          v.description('Timeline message time.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      triggeredBy: v.optional(
        v.pipe(
          v.picklist(['rebilly', 'app', 'direct-api']),
          v.description('Shows who or what triggered the Timeline event.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist([
            'timeline-comment-created',
            'invoice-created',
            'invoice-issued',
            'invoice-abandoned',
            'invoice-voided',
            'invoice-past-due',
            'invoice-paid',
            'invoice-partially-paid',
            'invoice-disputed',
            'invoice-refunded',
            'invoice-partially-refunded',
            'invoice-renewal-payment-declined',
            'email-message-sent',
            'coupon-applied',
            'transaction-approved',
            'transaction-abandoned',
            'transaction-canceled',
            'transaction-declined',
            'transaction-initiated',
            'transaction-refunded',
            'transaction-voided',
          ]),
          v.description('Timeline message type.'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .output(InvoiceTimelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesIdTimelineMessageId = os
  .route({
    method: 'GET',
    path: '/invoices/{id}/timeline/{messageId}',
    tags: ['Invoices'],
    summary: 'Retrieve an Invoice Timeline message',
    description: 'Retrieve a invoice message with specified identifier string.\n',
    successDescription: 'Invoice message was retrieved successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      messageId: v.string(),
    }),
  )
  .output(InvoiceTimelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInvoicesIdTimelineMessageId = os
  .route({
    method: 'DELETE',
    path: '/invoices/{id}/timeline/{messageId}',
    tags: ['Invoices'],
    summary: 'Delete an Invoice Timeline message',
    description: 'Delete an Invoice Timeline message with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Invoice Timeline message was deleted.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      messageId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesIdTransaction = os
  .route({
    method: 'POST',
    path: '/invoices/{id}/transaction',
    tags: ['Invoices'],
    summary: 'Apply a transaction to an invoice',
    description:
      'Apply a transaction to an invoice. The invoice must be unpaid. The transaction must have a non-zero unused amount (not fully applied to other invoices).\n',
    successDescription: 'Transaction was applied to invoice successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      amount: v.optional(
        v.pipe(
          v.number(),
          v.description(
            "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
          ),
        ),
      ),
      transactionId: v.pipe(v.string(), v.description('Transaction to be applied to the invoice.')),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesIdTransactionAllocations = os
  .route({
    method: 'GET',
    path: '/invoices/{id}/transaction-allocations',
    tags: ['Invoices'],
    summary: 'Get transaction amounts allocated to an invoice',
    description: 'Get the precise amounts from a transaction allocated as invoice payments.',
    successDescription: 'List of allocations was retrieved successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(v.array(InvoiceTransactionAllocationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesIdVoid = os
  .route({
    method: 'POST',
    path: '/invoices/{id}/void',
    tags: ['Invoices'],
    summary: 'Void an invoice',
    description: 'Void an invoice with specified identifier string.\n',
    successStatus: 201,
    successDescription: 'Invoice was voided successfully.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
