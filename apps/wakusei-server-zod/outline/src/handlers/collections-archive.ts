import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionSchema, PolicySchema } from '../components'

export const postCollectionsArchive = os
  .route({
    method: 'POST',
    path: '/collections.archive',
    tags: ['Collections'],
    summary: 'Archive a collection',
    description:
      'Archiving a collection hides it, and all of the documents within it, from the sidebar and search results. Archived collections can be restored at a later date.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
      reason: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description:
            'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: CollectionSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
