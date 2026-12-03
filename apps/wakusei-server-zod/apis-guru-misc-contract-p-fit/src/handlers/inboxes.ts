import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(InboxModelGetSchema))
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
  .input(z.object({ inbox_id: z.string() }))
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
  .input(z.object({ inbox_id: z.string() }))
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
    z.object({
      inbox_id: z.string(),
      name: z.string().exactOptional(),
      project: z
        .string()
        .regex(/[A-z0-9]/)
        .length(24)
        .meta({ examples: ['abcdef123456789abcdef123'] })
        .exactOptional(),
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
  .input(z.object({ inbox_id: z.string() }))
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
  .input(z.object({ inbox_id: z.string() }))
  .output(z.array(DocumentModelGetSchema))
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
    z.object({
      inbox_id: z.string(),
      how: z.enum(['FULL', 'SOURCE_FILES']).default('FULL').exactOptional(),
      what: z.enum(['ALL', 'DONE']).default('ALL').exactOptional(),
      start_date: z.iso.datetime({ offset: true }).exactOptional(),
      end_date: z.iso.datetime({ offset: true }).exactOptional(),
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
    z.object({
      inbox_id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      start_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
      end_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
      order_by: z.string().exactOptional(),
    }),
  )
  .output(z.array(DocumentModelPaginatedSchema))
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
    z.object({
      inbox_id: z.string(),
      name: z.string().default('predicted').exactOptional(),
      reviewer: z.enum(['Human', 'Machine']).default('Machine').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
