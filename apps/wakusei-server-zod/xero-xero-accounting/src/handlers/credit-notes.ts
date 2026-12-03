import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      unitdp: z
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
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      CreditNotes: z.array(CreditNoteSchema).exactOptional(),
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
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      CreditNotes: z.array(CreditNoteSchema).exactOptional(),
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
    z.object({
      CreditNoteID: z.uuid(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      CreditNoteID: z.uuid(),
      unitdp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      CreditNotes: z.array(CreditNoteSchema).exactOptional(),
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
  .input(z.object({ CreditNoteID: z.uuid() }))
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
  .input(z.object({ CreditNoteID: z.uuid(), AttachmentID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesCreditNoteIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment on a specific credit note by file name',
    successDescription: 'Success - return response of attachment for Credit Note as binary data',
  })
  .input(z.object({ CreditNoteID: z.uuid(), FileName: z.string() }))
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
  .input(z.object({ CreditNoteID: z.uuid(), FileName: z.string() }))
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
    z.object({
      CreditNoteID: z.uuid(),
      FileName: z.string(),
      IncludeOnline: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ CreditNoteID: z.uuid() }))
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
    z.object({
      CreditNoteID: z.uuid(),
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      Allocations: z.array(AllocationSchema).exactOptional(),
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
  .input(z.object({ CreditNoteID: z.uuid(), AllocationID: z.uuid() }))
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
  .input(z.object({ CreditNoteID: z.uuid() }))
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
    z.object({
      CreditNoteID: z.uuid(),
      HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
