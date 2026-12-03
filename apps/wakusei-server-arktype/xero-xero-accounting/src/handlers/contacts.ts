import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'where?': type('string'),
      'order?': type('string'),
      'IDs?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'summaryOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'searchTerm?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'Contacts?': type(ContactSchema).array(),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'Contacts?': type(ContactSchema).array(),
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
  .input(type({ ContactNumber: type('string') }))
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
  .input(type({ ContactID: type('string.uuid') }))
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
    type({
      ContactID: type('string.uuid'),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'Contacts?': type(ContactSchema).array(),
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
  .input(type({ ContactID: type('string.uuid') }))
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
  .input(type({ ContactID: type('string.uuid'), AttachmentID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsContactIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific contact by file name',
    successDescription: 'Success - return response of attachment for Contact as binary data',
  })
  .input(type({ ContactID: type('string.uuid'), FileName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/Contacts/{ContactID}/Attachments/{FileName}',
    tags: ['Accounting'],
    successDescription:
      'Success - return response of type Attachments array with an updated Attachment',
  })
  .input(type({ ContactID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ ContactID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ ContactID: type('string.uuid') }))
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
  .input(type({ ContactID: type('string.uuid') }))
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
    type({ ContactID: type('string.uuid'), 'HistoryRecords?': type(HistoryRecordSchema).array() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
