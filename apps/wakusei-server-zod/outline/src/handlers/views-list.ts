import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationSchema, ViewSchema } from '../components'

export const postViewsList = os
  .route({
    method: 'POST',
    path: '/views.list',
    tags: ['Views'],
    summary: 'List all views',
    description: 'List all users that have viewed a document and the overall view count.',
  })
  .input(
    z.intersection(
      PaginationSchema,
      z.object({
        documentId: z.uuid().meta({ description: 'The document ID to retrieve views for' }),
        includeSuspended: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to include views from suspended users' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(ViewSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
