import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionSchema, PolicySchema } from '../components'

export const postCollectionsRestore = os
  .route({
    method: 'POST',
    path: '/collections.restore',
    tags: ['Collections'],
    summary: 'Restore an archived collection',
    description:
      'Restore a previously archived collection, making it and the documents within it visible in the sidebar and search results once again.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }))
  .output(
    z.object({
      data: CollectionSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
