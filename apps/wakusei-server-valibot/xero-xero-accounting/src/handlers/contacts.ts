import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      IDs: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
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
      includeArchived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      summaryOnly: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      searchTerm: v.optional(v.string()),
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
      Contacts: v.optional(v.array(ContactSchema)),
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
      Contacts: v.optional(v.array(ContactSchema)),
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
  .input(v.object({ ContactNumber: v.string() }))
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
  .input(
    v.object({
      ContactID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      ContactID: v.pipe(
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
      Contacts: v.optional(v.array(ContactSchema)),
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
  .input(
    v.object({
      ContactID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      ContactID: v.pipe(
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

export const getContactsContactIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific contact by file name',
    successDescription: 'Success - return response of attachment for Contact as binary data',
  })
  .input(
    v.object({
      ContactID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsContactIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/Contacts/{ContactID}/Attachments/{FileName}',
    tags: ['Accounting'],
    successDescription:
      'Success - return response of type Attachments array with an updated Attachment',
  })
  .input(
    v.object({
      ContactID: v.pipe(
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

export const putContactsContactIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/Contacts/{ContactID}/Attachments/{FileName}',
    tags: ['Accounting'],
    successDescription:
      'Success - return response of type Attachments array with an newly created Attachment',
  })
  .input(
    v.object({
      ContactID: v.pipe(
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

export const getContactsContactIDCISSettings = os
  .route({
    method: 'GET',
    path: '/Contacts/{ContactID}/CISSettings',
    tags: ['Accounting'],
    summary: 'Retrieves CIS settings for a specific contact in a Xero organisation',
    successDescription: 'Success - return response of type CISSettings for a specific Contact',
  })
  .input(
    v.object({
      ContactID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      ContactID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      ContactID: v.pipe(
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
