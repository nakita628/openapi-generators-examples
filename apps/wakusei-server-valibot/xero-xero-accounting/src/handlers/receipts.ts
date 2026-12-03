import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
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
    v.object({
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
      Receipts: v.optional(v.array(ReceiptSchema)),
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
    v.object({
      ReceiptID: v.pipe(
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
    v.object({
      ReceiptID: v.pipe(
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
      Receipts: v.optional(v.array(ReceiptSchema)),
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
  .input(
    v.object({
      ReceiptID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      ReceiptID: v.pipe(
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

export const getReceiptsReceiptIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific expense claim receipts by file name',
    successDescription: 'Success - return response of attachment for Receipt as binary data',
  })
  .input(
    v.object({
      ReceiptID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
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
  .input(
    v.object({
      ReceiptID: v.pipe(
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

export const putReceiptsReceiptIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/Receipts/{ReceiptID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates an attachment on a specific expense claim receipts by file name',
    successDescription:
      'Success - return response of type Attachments array with newly created Attachment for a specified Receipt',
  })
  .input(
    v.object({
      ReceiptID: v.pipe(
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

export const getReceiptsReceiptIDHistory = os
  .route({
    method: 'GET',
    path: '/Receipts/{ReceiptID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves a history record for a specific receipt',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(
    v.object({
      ReceiptID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      ReceiptID: v.pipe(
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
