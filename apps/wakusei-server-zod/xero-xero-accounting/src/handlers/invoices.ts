import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  InvoiceSchema,
  InvoicesSchema,
  OnlineInvoicesSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

export const getInvoices = os
  .route({
    method: 'GET',
    path: '/Invoices',
    tags: ['Accounting'],
    summary: 'Retrieves sales invoices or purchase bills',
    successDescription: 'Success - return response of type Invoices array with all Invoices',
  })
  .input(
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      IDs: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          ),
        )
        .exactOptional(),
      InvoiceNumbers: z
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
      ContactIDs: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          ),
        )
        .exactOptional(),
      Statuses: z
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
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      includeArchived: z.stringbool().exactOptional(),
      createdByMyApp: z.stringbool().exactOptional(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      summaryOnly: z.stringbool().default(false).exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      searchTerm: z.string().exactOptional(),
    }),
  )
  .output(InvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoices = os
  .route({
    method: 'POST',
    path: '/Invoices',
    tags: ['Accounting'],
    summary: 'Updates or creates one or more sales invoices or purchase bills',
    successDescription:
      'Success - return response of type Invoices array with newly created Invoice',
  })
  .input(
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      allowBackorders: z.stringbool().exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      Invoices: z.array(InvoiceSchema).exactOptional(),
    }),
  )
  .output(InvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoices = os
  .route({
    method: 'PUT',
    path: '/Invoices',
    tags: ['Accounting'],
    summary: 'Creates one or more sales invoices or purchase bills',
    successDescription:
      'Success - return response of type Invoices array with newly created Invoice',
  })
  .input(
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      allowBackorders: z.stringbool().exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      Invoices: z.array(InvoiceSchema).exactOptional(),
    }),
  )
  .output(InvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceID = os
  .route({
    method: 'GET',
    path: '/Invoices/{InvoiceID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific sales invoice or purchase bill using a unique invoice Id',
    successDescription: 'Success - return response of type Invoices array with specified Invoices',
  })
  .input(
    z.object({
      InvoiceID: z.uuid(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(InvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceID = os
  .route({
    method: 'POST',
    path: '/Invoices/{InvoiceID}',
    tags: ['Accounting'],
    summary: 'Updates a specific sales invoices or purchase bills',
    successDescription: 'Success - return response of type Invoices array with updated Invoice',
  })
  .input(
    z.object({
      InvoiceID: z.uuid(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      allowBackorders: z.stringbool().exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      Invoices: z.array(InvoiceSchema).exactOptional(),
    }),
  )
  .output(InvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIDPdf = os
  .route({
    method: 'GET',
    path: '/Invoices/{InvoiceID}/pdf',
    tags: ['Accounting'],
    summary: 'Retrieves invoices or purchase bills as PDF files',
    successDescription: 'Success - return response of byte array pdf version of specified Invoices',
  })
  .input(z.object({ InvoiceID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIDAttachments = os
  .route({
    method: 'GET',
    path: '/Invoices/{InvoiceID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific invoice or purchase bill',
    successDescription:
      'Success - return response of type Attachments array of Attachments for specified Invoices',
  })
  .input(z.object({ InvoiceID: z.uuid() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/Invoices/{InvoiceID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary:
      'Retrieves a specific attachment from a specific invoices or purchase bills by using a unique attachment Id',
    successDescription: 'Success - return response of attachment for Invoice as binary data',
  })
  .input(z.object({ InvoiceID: z.uuid(), AttachmentID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves an attachment from a specific invoice or purchase bill by filename',
    successDescription: 'Success - return response of attachment for Invoice as binary data',
  })
  .input(z.object({ InvoiceID: z.uuid(), FileName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates an attachment from a specific invoices or purchase bill by filename',
    successDescription:
      'Success - return response of type Attachments array with updated Attachment',
  })
  .input(z.object({ InvoiceID: z.uuid(), FileName: z.string() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoicesInvoiceIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates an attachment for a specific invoice or purchase bill by filename',
    successDescription:
      'Success - return response of type Attachments array with newly created Attachment',
  })
  .input(
    z.object({
      InvoiceID: z.uuid(),
      FileName: z.string(),
      IncludeOnline: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIDOnlineInvoice = os
  .route({
    method: 'GET',
    path: '/Invoices/{InvoiceID}/OnlineInvoice',
    tags: ['Accounting'],
    summary: 'Retrieves a URL to an online invoice',
    successDescription:
      'Success - return response of type OnlineInvoice array with one OnlineInvoice',
  })
  .input(z.object({ InvoiceID: z.uuid() }))
  .output(OnlineInvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIDEmail = os
  .route({
    method: 'POST',
    path: '/Invoices/{InvoiceID}/Email',
    tags: ['Accounting'],
    summary: 'Sends a copy of a specific invoice to related contact via email',
    successStatus: 204,
    successDescription: 'Success - return response 204 no content',
  })
  .input(
    z.object({
      InvoiceID: z.uuid(),
      Status: z
        .string()
        .meta({ description: 'Need at least one field to create an empty JSON payload' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIDHistory = os
  .route({
    method: 'GET',
    path: '/Invoices/{InvoiceID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history records for a specific invoice',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(z.object({ InvoiceID: z.uuid() }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoicesInvoiceIDHistory = os
  .route({
    method: 'PUT',
    path: '/Invoices/{InvoiceID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific invoice',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    z.object({ InvoiceID: z.uuid(), HistoryRecords: z.array(HistoryRecordSchema).exactOptional() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
