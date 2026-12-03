import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'where?': type('string'),
      'order?': type('string'),
      'IDs?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      ),
      'InvoiceNumbers?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'ContactIDs?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      ),
      'Statuses?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdByMyApp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'summaryOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchTerm?': type('string'),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allowBackorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'Invoices?': type(InvoiceSchema).array(),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allowBackorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'Invoices?': type(InvoiceSchema).array(),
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
    type({
      InvoiceID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      InvoiceID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allowBackorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'Invoices?': type(InvoiceSchema).array(),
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
  .input(type({ InvoiceID: type('string.uuid') }))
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
  .input(type({ InvoiceID: type('string.uuid') }))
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
  .input(type({ InvoiceID: type('string.uuid'), AttachmentID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves an attachment from a specific invoice or purchase bill by filename',
    successDescription: 'Success - return response of attachment for Invoice as binary data',
  })
  .input(type({ InvoiceID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ InvoiceID: type('string.uuid'), FileName: type('string') }))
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
    type({
      InvoiceID: type('string.uuid'),
      FileName: type('string'),
      'IncludeOnline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ InvoiceID: type('string.uuid') }))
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
    type({
      InvoiceID: type('string.uuid'),
      'Status?': type('string').describe('Need at least one field to create an empty JSON payload'),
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
  .input(type({ InvoiceID: type('string.uuid') }))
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
    type({ InvoiceID: type('string.uuid'), 'HistoryRecords?': type(HistoryRecordSchema).array() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
