import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      IDs: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      InvoiceNumbers: v.optional(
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
      ContactIDs: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      Statuses: v.optional(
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
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      includeArchived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      createdByMyApp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      summaryOnly: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      searchTerm: v.optional(v.string()),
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
    v.object({
      summarizeErrors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      allowBackorders: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      Invoices: v.optional(v.array(InvoiceSchema)),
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
    v.object({
      summarizeErrors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      allowBackorders: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      Invoices: v.optional(v.array(InvoiceSchema)),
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
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      unitdp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      allowBackorders: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      Invoices: v.optional(v.array(InvoiceSchema)),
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
  .input(
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      AttachmentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Invoices/{InvoiceID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves an attachment from a specific invoice or purchase bill by filename',
    successDescription: 'Success - return response of attachment for Invoice as binary data',
  })
  .input(
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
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
  .input(
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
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
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
      IncludeOnline: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .input(
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.string(),
          v.description('Need at least one field to create an empty JSON payload'),
        ),
      ),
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
  .input(
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      HistoryRecords: v.optional(v.array(HistoryRecordSchema)),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
