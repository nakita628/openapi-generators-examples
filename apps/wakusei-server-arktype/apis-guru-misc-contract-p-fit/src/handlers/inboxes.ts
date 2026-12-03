import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DocumentModelGetSchema,
  DocumentModelPaginatedSchema,
  InboxModelGetSchema,
  InboxModelPostSchema,
} from '../components'

export const getInboxes = os
  .route({
    method: 'GET',
    path: '/inboxes',
    tags: ['inboxes'],
    summary: 'Get list of inboxes',
    description: 'Simply return the list of inboxes',
    successDescription: 'Success',
  })
  .output(type(InboxModelGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxes = os
  .route({
    method: 'POST',
    path: '/inboxes',
    tags: ['inboxes'],
    summary: 'Create an inbox',
    description:
      'Create a new inbox in the given **project**\n\n**Permission required:** create_inbox',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(InboxModelPostSchema)
  .output(InboxModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxId = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}',
    tags: ['inboxes'],
    summary: 'Get Inbox attributes',
    description: 'Get the given inbox attributes\n\n**Permission required:** view_list',
    successDescription: 'Success',
  })
  .input(type({ inbox_id: type('string') }))
  .output(InboxModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInboxesInboxId = os
  .route({
    method: 'DELETE',
    path: '/inboxes/{inbox_id}',
    tags: ['inboxes'],
    summary: 'Delete an inbox',
    description:
      'Delete the given inbox.\n\n**WARNING** This will completely remove the inbox, this is not recoverable',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ inbox_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInboxesInboxId = os
  .route({
    method: 'PATCH',
    path: '/inboxes/{inbox_id}',
    tags: ['inboxes'],
    summary: 'Update inbox',
    description:
      'Update the given inbox with the provided arguments\n\n**Permission required:** view_list',
    successDescription: 'Success',
  })
  .input(
    type({
      inbox_id: type('string'),
      'name?': type('string'),
      'project?': type('string')
        .and(/[A-z0-9]/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
    }),
  )
  .output(InboxModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdDocumentVersions = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/document_versions',
    tags: ['inboxes'],
    successDescription: 'Success',
  })
  .input(type({ inbox_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdDocuments = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/documents',
    tags: ['inboxes'],
    summary: 'Get documents in the inbox',
    description: '**Permission required:** view_list',
    successDescription: 'Success',
  })
  .input(type({ inbox_id: type('string') }))
  .output(type(DocumentModelGetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInboxesInboxIdDocuments = os
  .route({
    method: 'DELETE',
    path: '/inboxes/{inbox_id}/documents',
    tags: ['inboxes'],
    summary: 'Delete documents',
    description:
      'in the given inbox.\n\nhow parameter: if how == "FULL", we delete the entire document, including its source files\nif how == "SOURCE_FILES", we only remove the (source) files and we set the archived flag. In practice this means\nall information in the database (json) remains available, but you can no longer download / visualise the original document.\n\nwhat parameter: if what == "DONE", we will only delete files which have status_data.feedback == True\nif what == "ALL" we will delete all files\n\nStart_date and end_date: when specified we will only delete files which are received after (respectively before) the timestamp\n\n**WARNING** This will completely remove the documents, this is **not recoverable**',
    successStatus: 204,
  })
  .input(
    type({
      inbox_id: type('string'),
      'how?': type("'FULL' | 'SOURCE_FILES'"),
      'what?': type("'ALL' | 'DONE'"),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboxesInboxIdPaginated = os
  .route({
    method: 'GET',
    path: '/inboxes/{inbox_id}/paginated',
    tags: ['inboxes'],
    summary: 'Get paginated list of documents in the inbox',
    description: '**Permission required:** view_list',
    successDescription: 'Success',
  })
  .input(
    type({
      inbox_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start_receive_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_receive_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'order_by?': type('string'),
    }),
  )
  .output(type(DocumentModelPaginatedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxesInboxIdReprocess = os
  .route({
    method: 'POST',
    path: '/inboxes/{inbox_id}/reprocess',
    tags: ['inboxes'],
    summary: 'Schedule inbox reprocessing',
    description:
      'This endpoint schedule reprocessing for documents in the given inbox; this will call the async processing,\njust like async document upload\n\n\n**Permission required:** upload',
    successDescription: 'Success',
  })
  .input(
    type({
      inbox_id: type('string'),
      'name?': type('string'),
      'reviewer?': type("'Human' | 'Machine'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
