import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postDocumentsArchived = os
  .route({
    method: 'POST',
    path: '/documents.archived',
    tags: ['Documents'],
    summary: 'List all archived documents',
    description:
      'This method will list all archived documents belonging to the workspace that the current user has access to.',
  })
  .input(
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        collectionId: z
          .uuid()
          .meta({ description: 'Optionally filter to a specific collection' })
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
