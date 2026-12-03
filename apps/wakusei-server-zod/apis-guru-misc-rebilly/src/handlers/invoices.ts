import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      filter: z.string().exactOptional(),
      sort: z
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(InvoiceSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      expand: z.string().exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      dueTime: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
        })
        .exactOptional(),
      issuedTime: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'Invoice issued time. Will be issued immediately if `null` or omitted.',
        })
        .exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(InvoiceItemSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _embedded: z
        .array(z.union([ProductEmbedSchema, PlanEmbedSchema]))
        .min(1)
        .meta({
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        })
        .exactOptional(),
      _links: z
        .array(z.union([SelfLinkSchema, ProductLinkSchema]))
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      createdTime: ServerTimestampSchema.meta({
        description: 'Invoice item created time.',
      }).exactOptional(),
      description: z.string().meta({ description: "Invoice item's description." }).exactOptional(),
      discountAmount: z
        .number()
        .meta({ description: 'Invoice item discount amount.', readOnly: true })
        .exactOptional(),
      periodEndTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'End time.' })
        .exactOptional(),
      periodNumber: z
        .int()
        .meta({ description: 'Invoice item subscription order period number.' })
        .exactOptional(),
      periodStartTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Start time.' })
        .exactOptional(),
      price: z
        .number()
        .meta({ description: "Invoice item's total price.", readOnly: true })
        .exactOptional(),
      productId: ResourceIdSchema.meta({ description: "The product's ID." }).exactOptional(),
      quantity: z.int().meta({ description: "Invoice item's quantity." }).exactOptional(),
      type: z.enum(['debit', 'credit']).meta({ description: "Invoice item's type." }),
      unitPrice: z.number().meta({ description: "Invoice item's price." }),
      updatedTime: ServerTimestampSchema.meta({
        description: 'Invoice item updated time.',
      }).exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      dueTime: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'Invoice due time. Will be set as current date-time if `null` or omitted.',
        })
        .exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      sort: z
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
      q: z.string().exactOptional(),
    }),
  )
  .output(z.array(InvoiceTimelineSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _links: z
        .array(SelfLinkSchema)
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      extraData: TimelineExtraDataSchema.exactOptional(),
      message: z
        .string()
        .meta({ description: 'The message that describes the message details.' })
        .exactOptional(),
      occurredTime: ServerTimestampSchema.meta({
        description: 'Timeline message time.',
        readOnly: true,
      }).exactOptional(),
      triggeredBy: z
        .enum(['rebilly', 'app', 'direct-api'])
        .meta({ description: 'Shows who or what triggered the Timeline event.', readOnly: true })
        .exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Timeline message type.', readOnly: true })
        .exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      messageId: z.string(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      messageId: z.string(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      amount: z
        .number()
        .meta({
          description:
            "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
        })
        .exactOptional(),
      transactionId: z.string().meta({ description: 'Transaction to be applied to the invoice.' }),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(InvoiceTransactionAllocationSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
