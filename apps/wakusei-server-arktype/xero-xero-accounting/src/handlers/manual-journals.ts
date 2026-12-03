import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'where?': type('string'),
      'order?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'ManualJournals?': type(ManualJournalSchema).array(),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'ManualJournals?': type(ManualJournalSchema).array(),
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
  .input(type({ ManualJournalID: type('string.uuid') }))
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
    type({
      ManualJournalID: type('string.uuid'),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'ManualJournals?': type(ManualJournalSchema).array(),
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
  .input(type({ ManualJournalID: type('string.uuid') }))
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
  .input(type({ ManualJournalID: type('string.uuid'), AttachmentID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManualJournalsManualJournalIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific manual journal by file name',
    successDescription: 'Success - return response of attachment for Manual Journal as binary data',
  })
  .input(type({ ManualJournalID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ ManualJournalID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ ManualJournalID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ ManualJournalID: type('string.uuid') }))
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
    type({
      ManualJournalID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
