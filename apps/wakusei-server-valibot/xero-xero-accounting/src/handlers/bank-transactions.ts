import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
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
      References: v.optional(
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
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      BankTransactions: v.optional(v.array(BankTransactionSchema)),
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
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      BankTransactions: v.optional(v.array(BankTransactionSchema)),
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
    v.object({
      BankTransactionID: v.pipe(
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
    v.object({
      BankTransactionID: v.pipe(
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
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      BankTransactions: v.optional(v.array(BankTransactionSchema)),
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
  .input(
    v.object({
      BankTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      BankTransactionID: v.pipe(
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

export const getBankTransactionsBankTransactionIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific bank transaction by filename',
    successDescription:
      'Success - return response of attachment for BankTransaction as binary data',
  })
  .input(
    v.object({
      BankTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransactionsBankTransactionIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment from a specific bank transaction by filename',
    successDescription: 'Success - return response of Attachments array of Attachment',
  })
  .input(
    v.object({
      BankTransactionID: v.pipe(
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

export const putBankTransactionsBankTransactionIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/BankTransactions/{BankTransactionID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates an attachment for a specific bank transaction by filename',
    successDescription: 'Success - return response of Attachments array of Attachment',
  })
  .input(
    v.object({
      BankTransactionID: v.pipe(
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

export const getBankTransactionsBankTransactionIDHistory = os
  .route({
    method: 'GET',
    path: '/BankTransactions/{BankTransactionID}/History',
    tags: ['Accounting'],
    summary:
      'Retrieves history from a specific bank transaction using a unique bank transaction Id',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(
    v.object({
      BankTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      BankTransactionID: v.pipe(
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
