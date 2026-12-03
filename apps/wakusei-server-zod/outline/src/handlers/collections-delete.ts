import { os } from '@orpc/server'
import * as z from 'zod'

export const postCollectionsDelete = os
  .route({
    method: 'POST',
    path: '/collections.delete',
    tags: ['Collections'],
    summary: 'Delete a collection',
    description:
      'Delete a collection and all of its documents. This action can’t be undone so please be careful.',
  })
  .input(
    z.object({
      id: z.uuid(),
      reason: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description:
            'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
