import { os } from '@orpc/server'
import * as v from 'valibot'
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
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      ManualJournals: v.optional(v.array(ManualJournalSchema)),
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
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      ManualJournals: v.optional(v.array(ManualJournalSchema)),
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
  .input(
    v.object({
      ManualJournalID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      ManualJournalID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      ManualJournals: v.optional(v.array(ManualJournalSchema)),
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
  .input(
    v.object({
      ManualJournalID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      ManualJournalID: v.pipe(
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

export const getManualJournalsManualJournalIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific manual journal by file name',
    successDescription: 'Success - return response of attachment for Manual Journal as binary data',
  })
  .input(
    v.object({
      ManualJournalID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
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
  .input(
    v.object({
      ManualJournalID: v.pipe(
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

export const putManualJournalsManualJournalIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/ManualJournals/{ManualJournalID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates a specific attachment for a specific manual journal by file name',
    successDescription:
      'Success - return response of type Attachments array with a newly created Attachment for a ManualJournals',
  })
  .input(
    v.object({
      ManualJournalID: v.pipe(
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

export const getManualJournalsManualJournalIDHistory = os
  .route({
    method: 'GET',
    path: '/ManualJournals/{ManualJournalID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history for a specific manual journal',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(
    v.object({
      ManualJournalID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      ManualJournalID: v.pipe(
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
