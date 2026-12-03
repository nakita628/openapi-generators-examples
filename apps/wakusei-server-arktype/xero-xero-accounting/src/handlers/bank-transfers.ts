import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'where?': type('string'),
      'order?': type('string'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'BankTransfers?': type(BankTransferDeleteSchema).array(),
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
  .input(type({ BankTransferID: type('string.uuid') }))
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
    type({
      BankTransferID: type('string.uuid'),
      Status: type('string').describe('The status of the bank transfer.'),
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
  .input(type({ BankTransferID: type('string.uuid') }))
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
  .input(type({ BankTransferID: type('string.uuid'), AttachmentID: type('string.uuid') }))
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
  .input(type({ BankTransferID: type('string.uuid'), FileName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransfersBankTransferIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/BankTransfers/{BankTransferID}/Attachments/{FileName}',
    tags: ['Accounting'],
    successDescription:
      'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
  })
  .input(type({ BankTransferID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ BankTransferID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ BankTransferID: type('string.uuid') }))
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
    type({
      BankTransferID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
