import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  ManualJournalSchema,
  ManualJournalsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

export const getManualJournals = os
  .route({
    method: 'GET',
    path: '/ManualJournals',
    tags: ['Accounting'],
    summary: 'Retrieves manual journals',
    successDescription:
      'Success - return response of type ManualJournals array with a all ManualJournals',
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ManualJournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManualJournals = os
  .route({
    method: 'POST',
    path: '/ManualJournals',
    tags: ['Accounting'],
    summary: 'Updates or creates a single manual journal',
    successDescription:
      'Success - return response of type ManualJournals array with newly created ManualJournal',
  })
  .input(
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      ManualJournals: z.array(ManualJournalSchema).exactOptional(),
    }),
  )
  .output(ManualJournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putManualJournals = os
  .route({
    method: 'PUT',
    path: '/ManualJournals',
    tags: ['Accounting'],
    summary: 'Creates one or more manual journals',
    successDescription:
      'Success - return response of type ManualJournals array with newly created ManualJournal',
  })
  .input(
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      ManualJournals: z.array(ManualJournalSchema).exactOptional(),
    }),
  )
  .output(ManualJournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManualJournalsManualJournalID = os
  .route({
    method: 'GET',
    path: '/ManualJournals/{ManualJournalID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific manual journal',
    successDescription:
      'Success - return response of type ManualJournals array with a specified ManualJournals',
  })
  .input(z.object({ ManualJournalID: z.uuid() }))
  .output(ManualJournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManualJournalsManualJournalID = os
  .route({
    method: 'POST',
    path: '/ManualJournals/{ManualJournalID}',
    tags: ['Accounting'],
    summary: 'Updates a specific manual journal',
    successDescription:
      'Success - return response of type ManualJournals array with an updated ManualJournal',
  })
  .input(
    z.object({
      ManualJournalID: z.uuid(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      ManualJournals: z.array(ManualJournalSchema).exactOptional(),
    }),
  )
  .output(ManualJournalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManualJournalsManualJournalIDAttachments = os
  .route({
    method: 'GET',
    path: '/ManualJournals/{ManualJournalID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachment for a specific manual journal',
    successDescription:
      'Success - return response of type Attachments array with all Attachments for a ManualJournals',
  })
  .input(z.object({ ManualJournalID: z.uuid() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManualJournalsManualJournalIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/ManualJournals/{ManualJournalID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary:
      'Allows you to retrieve a specific attachment from a specific manual journal using a unique attachment Id',
    successDescription: 'Success - return response of attachment for Manual Journal as binary data',
  })
  .input(z.object({ ManualJournalID: z.uuid(), AttachmentID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManualJournalsManualJournalIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific manual journal by file name',
    successDescription: 'Success - return response of attachment for Manual Journal as binary data',
  })
  .input(z.object({ ManualJournalID: z.uuid(), FileName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManualJournalsManualJournalIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment from a specific manual journal by file name',
    successDescription:
      'Success - return response of type Attachments array with an update Attachment for a ManualJournals',
  })
  .input(z.object({ ManualJournalID: z.uuid(), FileName: z.string() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putManualJournalsManualJournalIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates a specific attachment for a specific manual journal by file name',
    successDescription:
      'Success - return response of type Attachments array with a newly created Attachment for a ManualJournals',
  })
  .input(z.object({ ManualJournalID: z.uuid(), FileName: z.string() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManualJournalsManualJournalIDHistory = os
  .route({
    method: 'GET',
    path: '/ManualJournals/{ManualJournalID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history for a specific manual journal',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(z.object({ ManualJournalID: z.uuid() }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putManualJournalsManualJournalIDHistory = os
  .route({
    method: 'PUT',
    path: '/ManualJournals/{ManualJournalID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific manual journal',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    z.object({
      ManualJournalID: z.uuid(),
      HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
