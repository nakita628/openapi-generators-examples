import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  CISSettingsSchema,
  ContactSchema,
  ContactsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

export const getContacts = os
  .route({
    method: 'GET',
    path: '/Contacts',
    tags: ['Accounting'],
    summary: 'Retrieves all contacts in a Xero organisation',
    successDescription: 'Success - return response of type Contacts array with 0 to N Contact',
  })
  .input(
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      IDs: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      includeArchived: z.stringbool().exactOptional(),
      summaryOnly: z.stringbool().default(false).exactOptional(),
      searchTerm: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ContactsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContacts = os
  .route({
    method: 'POST',
    path: '/Contacts',
    tags: ['Accounting'],
    summary: 'Updates or creates one or more contacts in a Xero organisation',
    successDescription:
      'Success - return response of type Contacts array with newly created Contact',
  })
  .input(
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      Contacts: z.array(ContactSchema).exactOptional(),
    }),
  )
  .output(ContactsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContacts = os
  .route({
    method: 'PUT',
    path: '/Contacts',
    tags: ['Accounting'],
    summary: 'Creates multiple contacts (bulk) in a Xero organisation',
    successDescription:
      'Success - return response of type Contacts array with newly created Contact',
  })
  .input(
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      Contacts: z.array(ContactSchema).exactOptional(),
    }),
  )
  .output(ContactsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactNumber = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactNumber}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific contact by contact number in a Xero organisation',
    successDescription: 'Success - return response of type Contacts array with a unique Contact',
  })
  .input(z.object({ ContactNumber: z.string() }))
  .output(ContactsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactID = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific contacts in a Xero organisation using a unique contact Id',
    successDescription: 'Success - return response of type Contacts array with a unique Contact',
  })
  .input(z.object({ ContactID: z.uuid() }))
  .output(ContactsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactID = os
  .route({
    method: 'POST',
    path: '/Contacts/{ContactID}',
    tags: ['Accounting'],
    summary: 'Updates a specific contact in a Xero organisation',
    successDescription: 'Success - return response of type Contacts array with an updated Contact',
  })
  .input(
    z.object({
      ContactID: z.uuid(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      Contacts: z.array(ContactSchema).exactOptional(),
    }),
  )
  .output(ContactsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIDAttachments = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific contact in a Xero organisation',
    successDescription:
      'Success - return response of type Attachments array with 0 to N Attachment',
  })
  .input(z.object({ ContactID: z.uuid() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific contact using a unique attachment Id',
    successDescription: 'Success - return response of attachment for Contact as binary data',
  })
  .input(z.object({ ContactID: z.uuid(), AttachmentID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific contact by file name',
    successDescription: 'Success - return response of attachment for Contact as binary data',
  })
  .input(z.object({ ContactID: z.uuid(), FileName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/Contacts/{ContactID}/Attachments/{FileName}',
    tags: ['Accounting'],
    successDescription:
      'Success - return response of type Attachments array with an updated Attachment',
  })
  .input(z.object({ ContactID: z.uuid(), FileName: z.string() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsContactIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/Contacts/{ContactID}/Attachments/{FileName}',
    tags: ['Accounting'],
    successDescription:
      'Success - return response of type Attachments array with an newly created Attachment',
  })
  .input(z.object({ ContactID: z.uuid(), FileName: z.string() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIDCISSettings = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactID}/CISSettings',
    tags: ['Accounting'],
    summary: 'Retrieves CIS settings for a specific contact in a Xero organisation',
    successDescription: 'Success - return response of type CISSettings for a specific Contact',
  })
  .input(z.object({ ContactID: z.uuid() }))
  .output(CISSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIDHistory = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history records for a specific contact',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(z.object({ ContactID: z.uuid() }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsContactIDHistory = os
  .route({
    method: 'PUT',
    path: '/Contacts/{ContactID}/History',
    tags: ['Accounting'],
    summary: 'Creates a new history record for a specific contact',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    z.object({ ContactID: z.uuid(), HistoryRecords: z.array(HistoryRecordSchema).exactOptional() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
