import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionSchema, CollectionsSchema, ItemsOffsetPaginatedSchema } from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Collections'],
    summary: 'List all collections',
    description:
      'Retrieves all collections for a given user.\n\nCurrently, only the `favorites` collection\nis supported.',
    successDescription: 'Returns all collections for the given user.',
  })
  .input(
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(CollectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdItems = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/items',
    tags: ['Collections'],
    summary: 'List collection items',
    description: 'Retrieves the files and/or folders contained within\nthis collection.',
    successDescription: 'Returns an array of items in the collection.',
  })
  .input(
    z.object({
      collection_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(ItemsOffsetPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}',
    tags: ['Collections'],
    summary: 'Get collection by ID',
    description: 'Retrieves a collection by its ID.',
    successDescription: 'Returns an array of items in the collection.',
  })
  .input(z.object({ collection_id: z.string() }))
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
