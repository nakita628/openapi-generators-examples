import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
    v.object({
      collection_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
  .input(v.object({ collection_id: v.string() }))
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
