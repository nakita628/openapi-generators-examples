import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentSchema, PaginationSchema, PolicySchema, StarSchema } from '../components'

export const postStarsList = os
  .route({
    method: 'POST',
    path: '/stars.list',
    tags: ['Stars'],
    summary: 'List all stars',
    description:
      'List all starred documents for the authenticated user. Stars allow users to bookmark important documents for quick access in the sidebar.',
  })
  .input(PaginationSchema)
  .output(
    z.object({
      data: z
        .object({
          stars: z.array(StarSchema).exactOptional(),
          documents: z.array(DocumentSchema).exactOptional(),
        })
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
