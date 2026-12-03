import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      collectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
