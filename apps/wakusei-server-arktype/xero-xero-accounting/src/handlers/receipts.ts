import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  ReceiptSchema,
  ReceiptsSchema,
} from '../components'

export const getReceipts = os
  .route({
    method: 'GET',
    path: '/Receipts',
    tags: ['Accounting'],
    summary: 'Retrieves draft expense claim receipts for any user',
    successDescription: 'Success - return response of type Receipts array for all Receipt',
  })
  .input(
    type({
      'where?': type('string'),
      'order?': type('string'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ReceiptsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReceipts = os
  .route({
    method: 'PUT',
    path: '/Receipts',
    tags: ['Accounting'],
    summary: 'Creates draft expense claim receipts for any user',
    successDescription:
      'Success - return response of type Receipts array for newly created Receipt',
  })
  .input(
    type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Receipts?': type(ReceiptSchema).array(),
    }),
  )
  .output(ReceiptsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReceiptsReceiptID = os
  .route({
    method: 'GET',
    path: '/Receipts/{ReceiptID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific draft expense claim receipt by using a unique receipt Id',
    successDescription: 'Success - return response of type Receipts array for a specified Receipt',
  })
  .input(
    type({
      ReceiptID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ReceiptsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReceiptsReceiptID = os
  .route({
    method: 'POST',
    path: '/Receipts/{ReceiptID}',
    tags: ['Accounting'],
    summary: 'Updates a specific draft expense claim receipts',
    successDescription: 'Success - return response of type Receipts array for updated Receipt',
  })
  .input(
    type({
      ReceiptID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Receipts?': type(ReceiptSchema).array(),
    }),
  )
  .output(ReceiptsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReceiptsReceiptIDAttachments = os
  .route({
    method: 'GET',
    path: '/Receipts/{ReceiptID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific expense claim receipt',
    successDescription:
      'Success - return response of type Attachments array of Attachments for a specified Receipt',
  })
  .input(type({ ReceiptID: type('string.uuid') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReceiptsReceiptIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/Receipts/{ReceiptID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary:
      'Retrieves a specific attachments from a specific expense claim receipts by using a unique attachment Id',
    successDescription: 'Success - return response of attachment for Receipt as binary data',
  })
  .input(type({ ReceiptID: type('string.uuid'), AttachmentID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReceiptsReceiptIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific expense claim receipts by file name',
    successDescription: 'Success - return response of attachment for Receipt as binary data',
  })
  .input(type({ ReceiptID: type('string.uuid'), FileName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReceiptsReceiptIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment on a specific expense claim receipts by file name',
    successDescription:
      'Success - return response of type Attachments array with updated Attachment for a specified Receipt',
  })
  .input(type({ ReceiptID: type('string.uuid'), FileName: type('string') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReceiptsReceiptIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates an attachment on a specific expense claim receipts by file name',
    successDescription:
      'Success - return response of type Attachments array with newly created Attachment for a specified Receipt',
  })
  .input(type({ ReceiptID: type('string.uuid'), FileName: type('string') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReceiptsReceiptIDHistory = os
  .route({
    method: 'GET',
    path: '/Receipts/{ReceiptID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves a history record for a specific receipt',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(type({ ReceiptID: type('string.uuid') }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReceiptsReceiptIDHistory = os
  .route({
    method: 'PUT',
    path: '/Receipts/{ReceiptID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific receipt',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    type({ ReceiptID: type('string.uuid'), 'HistoryRecords?': type(HistoryRecordSchema).array() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
