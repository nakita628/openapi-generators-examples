import { os } from '@orpc/server'
import * as z from 'zod'
import { CommentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postCommentsList = os
  .route({
    method: 'POST',
    path: '/comments.list',
    tags: ['Comments'],
    summary: 'List all comments',
    description: 'This method will list all comments matching the given properties.',
  })
  .input(
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        documentId: z.uuid().meta({ description: 'Filter to a specific document' }).exactOptional(),
        collectionId: z
          .uuid()
          .meta({ description: 'Filter to a specific collection' })
          .exactOptional(),
        includeAnchorText: z
          .boolean()
          .meta({
            description:
              'Include the document text that the comment is anchored to, if any, in the response.',
          })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(CommentSchema).exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
