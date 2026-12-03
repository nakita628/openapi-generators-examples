import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        documentId: z
          .uuid()
          .meta({ description: 'Filter to attachments associated with this document.' })
          .exactOptional(),
        userId: z
          .uuid()
          .meta({ description: 'Filter to attachments uploaded by this user.' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(AttachmentSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
