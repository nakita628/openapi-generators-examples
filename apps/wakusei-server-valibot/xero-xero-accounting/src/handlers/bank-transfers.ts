import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AttachmentsSchema,
  BankTransferDeleteSchema,
  BankTransfersSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

export const getBankTransfers = os
  .route({
    method: 'GET',
    path: '/BankTransfers',
    tags: ['Accounting'],
    summary: 'Retrieves all bank transfers',
    successDescription: 'Success - return response of BankTransfers array of 0 to N BankTransfer',
  })
  .input(
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(BankTransfersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransfers = os
  .route({
    method: 'POST',
    path: '/BankTransfers',
    tags: ['Accounting'],
    summary: 'Deletes one or more bank transfers',
    successDescription: 'Success - return response of BankTransfers array of deleted BankTransfer',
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
      BankTransfers: v.optional(v.array(BankTransferDeleteSchema)),
    }),
  )
  .output(BankTransfersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBankTransfers = os
  .route({
    method: 'PUT',
    path: '/BankTransfers',
    tags: ['Accounting'],
    summary: 'Creates a bank transfer',
    successDescription: 'Success - return response of BankTransfers array of one BankTransfer',
  })
  .input(BankTransfersSchema)
  .output(BankTransfersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankTransfersBankTransferID = os
  .route({
    method: 'GET',
    path: '/BankTransfers/{BankTransferID}',
    tags: ['Accounting'],
    summary: 'Retrieves specific bank transfers by using a unique bank transfer Id',
    successDescription: 'Success - return response of BankTransfers array with one BankTransfer',
  })
  .input(
    v.object({
      BankTransferID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(BankTransfersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransfersBankTransferID = os
  .route({
    method: 'POST',
    path: '/BankTransfers/{BankTransferID}',
    tags: ['Accounting'],
    summary: 'Deletes a specific bank transfer',
    successDescription:
      'Success - return response of BankTransfers array with one deleted BankTransfer',
  })
  .input(
    v.object({
      BankTransferID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Status: v.pipe(
        v.optional(v.string(), 'DELETED'),
        v.description('The status of the bank transfer.'),
      ),
    }),
  )
  .output(BankTransfersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankTransfersBankTransferIDAttachments = os
  .route({
    method: 'GET',
    path: '/BankTransfers/{BankTransferID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments from a specific bank transfer',
    successDescription:
      'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
  })
  .input(
    v.object({
      BankTransferID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankTransfersBankTransferIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/BankTransfers/{BankTransferID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary:
      'Retrieves a specific attachment from a specific bank transfer using a unique attachment ID',
    successDescription:
      'Success - return response of binary data from the Attachment to a Bank Transfer',
  })
  .input(
    v.object({
      BankTransferID: v.pipe(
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

export const getBankTransfersBankTransferIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment on a specific bank transfer by file name',
    successDescription:
      'Success - return response of binary data from the Attachment to a Bank Transfer',
  })
  .input(
    v.object({
      BankTransferID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransfersBankTransferIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
    tags: ['Accounting'],
    successDescription:
      'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
  })
  .input(
    v.object({
      BankTransferID: v.pipe(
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

export const putBankTransfersBankTransferIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
    tags: ['Accounting'],
    successDescription:
      'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
  })
  .input(
    v.object({
      BankTransferID: v.pipe(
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

export const getBankTransfersBankTransferIDHistory = os
  .route({
    method: 'GET',
    path: '/BankTransfers/{BankTransferID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history from a specific bank transfer using a unique bank transfer Id',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(
    v.object({
      BankTransferID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBankTransfersBankTransferIDHistory = os
  .route({
    method: 'PUT',
    path: '/BankTransfers/{BankTransferID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific bank transfer',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    v.object({
      BankTransferID: v.pipe(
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
