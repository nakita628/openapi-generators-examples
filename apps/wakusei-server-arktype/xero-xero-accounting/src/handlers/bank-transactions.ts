import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'where?': type('string'),
      'order?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'References?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'BankTransactions?': type(BankTransactionSchema).array(),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'BankTransactions?': type(BankTransactionSchema).array(),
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
    type({
      BankTransactionID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      BankTransactionID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'BankTransactions?': type(BankTransactionSchema).array(),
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
  .input(type({ BankTransactionID: type('string.uuid') }))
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
  .input(type({ BankTransactionID: type('string.uuid'), AttachmentID: type('string.uuid') }))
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
  .input(type({ BankTransactionID: type('string.uuid'), FileName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransactionsBankTransactionIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment from a specific bank transaction by filename',
    successDescription: 'Success - return response of Attachments array of Attachment',
  })
  .input(type({ BankTransactionID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ BankTransactionID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ BankTransactionID: type('string.uuid') }))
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
    type({
      BankTransactionID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
