import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': type('string'),
      'expand?': type('string'),
    }),
  )
  .output(type(InvoiceSchema).array())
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'expand?': type('string'),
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
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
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
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'dueTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Invoice due time. Will be set same as `issuedTime` if `null` or omitted.'),
      'issuedTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Invoice issued time. Will be issued immediately if `null` or omitted.'),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'expand?': type('string'),
    }),
  )
  .output(type(InvoiceItemSchema).array())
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_embedded?': type(type(type(ProductEmbedSchema).or(PlanEmbedSchema)).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        ),
      '_links?': type(type(type(SelfLinkSchema).or(ProductLinkSchema)).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'createdTime?': ServerTimestampSchema.describe('Invoice item created time.'),
      'description?': type('string').describe("Invoice item's description."),
      'discountAmount?': type('number').describe('Invoice item discount amount.'),
      'periodEndTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End time.'),
      'periodNumber?': type('number.integer').describe(
        'Invoice item subscription order period number.',
      ),
      'periodStartTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time.'),
      'price?': type('number').describe("Invoice item's total price."),
      'productId?': ResourceIdSchema.describe("The product's ID."),
      'quantity?': type('number.integer').describe("Invoice item's quantity."),
      type: type("'debit' | 'credit'").describe("Invoice item's type."),
      unitPrice: type('number').describe("Invoice item's price."),
      'updatedTime?': ServerTimestampSchema.describe('Invoice item updated time.'),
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
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'dueTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Invoice due time. Will be set as current date-time if `null` or omitted.'),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'q?': type('string'),
    }),
  )
  .output(type(InvoiceTimelineSchema).array())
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_links?': type(type(SelfLinkSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'extraData?': TimelineExtraDataSchema,
      'message?': type('string').describe('The message that describes the message details.'),
      'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
      'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
        'Shows who or what triggered the Timeline event.',
      ),
      'type?': type
        .enumerated(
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
        )
        .describe('Timeline message type.'),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: type('string'),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: type('string'),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'amount?': type('number').describe(
        "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
      ),
      transactionId: type('string').describe('Transaction to be applied to the invoice.'),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(InvoiceTransactionAllocationSchema).array())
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
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
