import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postDocumentsDrafts = os
  .route({
    method: 'POST',
    path: '/documents.drafts',
    tags: ['Documents'],
    summary: 'List all draft documents',
    description: 'This method will list all draft documents belonging to the current user.',
  })
  .input(
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        collectionId: z
          .uuid()
          .meta({ description: 'A collection to search within' })
          .exactOptional(),
        dateFilter: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({
            description:
              'Any documents that have not been updated within the specified period will be filtered out',
            examples: ['month'],
          })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(DocumentSchema).exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
