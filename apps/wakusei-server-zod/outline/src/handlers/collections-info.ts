import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionSchema, PolicySchema } from '../components'

export const postCollectionsInfo = os
  .route({
    method: 'POST',
    path: '/collections.info',
    tags: ['Collections'],
    summary: 'Retrieve a collection',
    description: 'Retrieve the details of a collection by its unique identifier.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }))
  .output(
    z.object({
      data: CollectionSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
