import { os } from '@orpc/server'
import { type } from 'arktype'
import { AttachmentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postAttachmentsList = os
  .route({
    method: 'POST',
    path: '/attachments.list',
    tags: ['Attachments'],
    summary: 'List all attachments',
    description:
      'List all attachments in the workspace, optionally filtered by the document or user they are associated with.',
  })
  .input(
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'documentId?': type('string.uuid').describe(
          'Filter to attachments associated with this document.',
        ),
        'userId?': type('string.uuid').describe('Filter to attachments uploaded by this user.'),
      }),
    ),
  )
  .output(
    type({
      'data?': type(AttachmentSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
