import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationSchema, PolicySchema, SortingSchema, TemplateSchema } from '../components'

export const postTemplatesList = os
  .route({
    method: 'POST',
    path: '/templates.list',
    tags: ['Templates'],
    summary: 'List all templates',
    description:
      'List all templates available to the current user. Optionally filter by collection. Templates not associated with a collection are workspace-wide.',
  })
  .input(
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        collectionId: z
          .uuid()
          .meta({ description: 'Optionally filter to a specific collection' })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'Search query to filter templates by title' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(TemplateSchema).exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
