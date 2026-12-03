import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionSchema } from '../components'

export const getCollectionCollectionId = os
  .route({
    method: 'GET',
    path: '/collection/{collectionId}',
    tags: ['collection'],
    summary: 'Get collection details',
    description: 'Returns full collection details in a JSON object.',
    successDescription: 'Collection details',
  })
  .input(
    z.object({
      collectionId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [537982] }),
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
