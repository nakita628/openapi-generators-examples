import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AllocationSchema,
  AllocationsSchema,
  AttachmentsSchema,
  CreditNoteSchema,
  CreditNotesSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

export const getCreditNotes = os
  .route({
    method: 'GET',
    path: '/CreditNotes',
    tags: ['Accounting'],
    summary: 'Retrieves any credit notes',
    successDescription: 'Success - return response of type Credit Notes array of CreditNote',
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
    }),
  )
  .output(CreditNotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotes = os
  .route({
    method: 'POST',
    path: '/CreditNotes',
    tags: ['Accounting'],
    summary: 'Updates or creates one or more credit notes',
    successDescription:
      'Success - return response of type Credit Notes array of newly created CreditNote',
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
      CreditNotes: v.optional(v.array(CreditNoteSchema)),
    }),
  )
  .output(CreditNotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCreditNotes = os
  .route({
    method: 'PUT',
    path: '/CreditNotes',
    tags: ['Accounting'],
    summary: 'Creates a new credit note',
    successDescription:
      'Success - return response of type Credit Notes array of newly created CreditNote',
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
      CreditNotes: v.optional(v.array(CreditNoteSchema)),
    }),
  )
  .output(CreditNotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesCreditNoteID = os
  .route({
    method: 'GET',
    path: '/CreditNotes/{CreditNoteID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific credit note using a unique credit note Id',
    successDescription:
      'Success - return response of type Credit Notes array with a unique CreditNote',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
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
  .output(CreditNotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteID = os
  .route({
    method: 'POST',
    path: '/CreditNotes/{CreditNoteID}',
    tags: ['Accounting'],
    summary: 'Updates a specific credit note',
    successDescription:
      'Success - return response of type Credit Notes array with updated CreditNote',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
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
      CreditNotes: v.optional(v.array(CreditNoteSchema)),
    }),
  )
  .output(CreditNotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesCreditNoteIDAttachments = os
  .route({
    method: 'GET',
    path: '/CreditNotes/{CreditNoteID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific credit notes',
    successDescription:
      'Success - return response of type Attachments array with all Attachment for specific Credit Note',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesCreditNoteIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/CreditNotes/{CreditNoteID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary:
      'Retrieves a specific attachment from a specific credit note using a unique attachment Id',
    successDescription: 'Success - return response of attachment for Credit Note as binary data',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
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

export const getCreditNotesCreditNoteIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment on a specific credit note by file name',
    successDescription: 'Success - return response of attachment for Credit Note as binary data',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates attachments on a specific credit note by file name',
    successDescription:
      'Success - return response of type Attachments array with updated Attachment for specific Credit Note',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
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

export const putCreditNotesCreditNoteIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates an attachment for a specific credit note',
    successDescription:
      'Success - return response of type Attachments array with newly created Attachment for specific Credit Note',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
      IncludeOnline: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesCreditNoteIDPdf = os
  .route({
    method: 'GET',
    path: '/CreditNotes/{CreditNoteID}/pdf',
    tags: ['Accounting'],
    summary: 'Retrieves credit notes as PDF files',
    successDescription:
      'Success - return response of binary data from the Attachment to a Credit Note',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCreditNotesCreditNoteIDAllocations = os
  .route({
    method: 'PUT',
    path: '/CreditNotes/{CreditNoteID}/Allocations',
    tags: ['Accounting'],
    summary: 'Creates allocation for a specific credit note',
    successDescription:
      'Success - return response of type Allocations array with newly created Allocation for specific Credit Note',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      Allocations: v.optional(v.array(AllocationSchema)),
    }),
  )
  .output(AllocationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCreditNotesCreditNoteIDAllocationsAllocationID = os
  .route({
    method: 'DELETE',
    path: '/CreditNotes/{CreditNoteID}/Allocations/{AllocationID}',
    tags: ['Accounting'],
    summary: 'Deletes an Allocation from a Credit Note',
    successDescription:
      'Success - return response of type Allocation with the isDeleted flag as true',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      AllocationID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AllocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesCreditNoteIDHistory = os
  .route({
    method: 'GET',
    path: '/CreditNotes/{CreditNoteID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history records of a specific credit note',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCreditNotesCreditNoteIDHistory = os
  .route({
    method: 'PUT',
    path: '/CreditNotes/{CreditNoteID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history records of a specific credit note',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    v.object({
      CreditNoteID: v.pipe(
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
