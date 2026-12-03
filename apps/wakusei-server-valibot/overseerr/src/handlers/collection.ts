import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [537982] }),
      ),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
    }),
  )
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
