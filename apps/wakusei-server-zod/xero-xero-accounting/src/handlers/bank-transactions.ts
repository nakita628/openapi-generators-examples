import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  BankTransactionSchema,
  BankTransactionsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

export const getBankTransactions = os
  .route({
    method: 'GET',
    path: '/BankTransactions',
    tags: ['Accounting'],
    summary: 'Retrieves any spent or received money transactions',
    successDescription:
      'Success - return response of type BankTransactions array with 0 to n BankTransaction',
  })
  .input(
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      References: z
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
    }),
  )
  .output(BankTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransactions = os
  .route({
    method: 'POST',
    path: '/BankTransactions',
    tags: ['Accounting'],
    summary: 'Updates or creates one or more spent or received money transaction',
    successDescription:
      'Success - return response of type BankTransactions array with new BankTransaction',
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
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      BankTransactions: z.array(BankTransactionSchema).exactOptional(),
    }),
  )
  .output(BankTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBankTransactions = os
  .route({
    method: 'PUT',
    path: '/BankTransactions',
    tags: ['Accounting'],
    summary: 'Creates one or more spent or received money transaction',
    successDescription:
      'Success - return response of type BankTransactions array with new BankTransaction',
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
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      BankTransactions: z.array(BankTransactionSchema).exactOptional(),
    }),
  )
  .output(BankTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankTransactionsBankTransactionID = os
  .route({
    method: 'GET',
    path: '/BankTransactions/{BankTransactionID}',
    tags: ['Accounting'],
    summary:
      'Retrieves a single spent or received money transaction by using a unique bank transaction Id',
    successDescription:
      'Success - return response of type BankTransactions array with a specific BankTransaction',
  })
  .input(
    z.object({
      BankTransactionID: z.uuid(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(BankTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransactionsBankTransactionID = os
  .route({
    method: 'POST',
    path: '/BankTransactions/{BankTransactionID}',
    tags: ['Accounting'],
    summary: 'Updates a single spent or received money transaction',
    successDescription:
      'Success - return response of type BankTransactions array with updated BankTransaction',
  })
  .input(
    z.object({
      BankTransactionID: z.uuid(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      BankTransactions: z.array(BankTransactionSchema).exactOptional(),
    }),
  )
  .output(BankTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankTransactionsBankTransactionIDAttachments = os
  .route({
    method: 'GET',
    path: '/BankTransactions/{BankTransactionID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves any attachments from a specific bank transactions',
    successDescription:
      'Success - return response of type Attachments array with 0 to n Attachment',
  })
  .input(z.object({ BankTransactionID: z.uuid() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankTransactionsBankTransactionIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/BankTransactions/{BankTransactionID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary:
      'Retrieves specific attachments from a specific BankTransaction using a unique attachment Id',
    successDescription:
      'Success - return response of attachment for BankTransaction as binary data',
  })
  .input(z.object({ BankTransactionID: z.uuid(), AttachmentID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankTransactionsBankTransactionIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific bank transaction by filename',
    successDescription:
      'Success - return response of attachment for BankTransaction as binary data',
  })
  .input(z.object({ BankTransactionID: z.uuid(), FileName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransactionsBankTransactionIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment from a specific bank transaction by filename',
    successDescription: 'Success - return response of Attachments array of Attachment',
  })
  .input(z.object({ BankTransactionID: z.uuid(), FileName: z.string() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBankTransactionsBankTransactionIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates an attachment for a specific bank transaction by filename',
    successDescription: 'Success - return response of Attachments array of Attachment',
  })
  .input(z.object({ BankTransactionID: z.uuid(), FileName: z.string() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankTransactionsBankTransactionIDHistory = os
  .route({
    method: 'GET',
    path: '/BankTransactions/{BankTransactionID}/History',
    tags: ['Accounting'],
    summary:
      'Retrieves history from a specific bank transaction using a unique bank transaction Id',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(z.object({ BankTransactionID: z.uuid() }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBankTransactionsBankTransactionIDHistory = os
  .route({
    method: 'PUT',
    path: '/BankTransactions/{BankTransactionID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific bank transactions',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    z.object({
      BankTransactionID: z.uuid(),
      HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
