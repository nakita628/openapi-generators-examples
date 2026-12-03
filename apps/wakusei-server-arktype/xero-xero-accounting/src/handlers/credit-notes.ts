import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'where?': type('string'),
      'order?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'CreditNotes?': type(CreditNoteSchema).array(),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'CreditNotes?': type(CreditNoteSchema).array(),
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
    type({
      CreditNoteID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      CreditNoteID: type('string.uuid'),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'CreditNotes?': type(CreditNoteSchema).array(),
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
  .input(type({ CreditNoteID: type('string.uuid') }))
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
  .input(type({ CreditNoteID: type('string.uuid'), AttachmentID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesCreditNoteIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/CreditNotes/{CreditNoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment on a specific credit note by file name',
    successDescription: 'Success - return response of attachment for Credit Note as binary data',
  })
  .input(type({ CreditNoteID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ CreditNoteID: type('string.uuid'), FileName: type('string') }))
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
    type({
      CreditNoteID: type('string.uuid'),
      FileName: type('string'),
      'IncludeOnline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ CreditNoteID: type('string.uuid') }))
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
    type({
      CreditNoteID: type('string.uuid'),
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Allocations?': type(AllocationSchema).array(),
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
  .input(type({ CreditNoteID: type('string.uuid'), AllocationID: type('string.uuid') }))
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
  .input(type({ CreditNoteID: type('string.uuid') }))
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
    type({
      CreditNoteID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
