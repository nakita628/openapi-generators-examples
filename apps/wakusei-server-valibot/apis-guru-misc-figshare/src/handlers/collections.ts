import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ArticleSchema,
  CollectionCompleteSchema,
  CollectionSchema,
  CollectionSearchSchema,
  CollectionVersionsSchema,
} from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['collections'],
    summary: 'Public Collections',
    description: 'Returns a list of public collections',
    successDescription: 'OK. An array of collections',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
      order: v.optional(
        v.optional(
          v.picklist(['published_date', 'modified_date', 'views', 'shares', 'cites']),
          'published_date',
        ),
      ),
      order_direction: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      institution: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      published_since: v.optional(v.string()),
      modified_since: v.optional(v.string()),
      group: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      resource_doi: v.optional(v.string()),
      doi: v.optional(v.string()),
      handle: v.optional(v.string()),
    }),
  )
  .output(v.array(CollectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsSearch = os
  .route({
    method: 'POST',
    path: '/collections/search',
    tags: ['collections'],
    summary: 'Public Collections Search',
    description: 'Returns a list of public collections',
    successDescription: 'OK. An array of collections',
  })
  .input(CollectionSearchSchema)
  .output(v.array(CollectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}',
    tags: ['collections'],
    summary: 'Collection details',
    description: 'View a collection',
    successDescription: 'OK. Collection representation',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(CollectionCompleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdArticles = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/articles',
    tags: ['collections'],
    summary: 'Public Collection Articles',
    description: 'Returns a list of public collection articles',
    successDescription: 'OK. An array of articles belonging to the collection',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
    }),
  )
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdVersions = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/versions',
    tags: ['collections'],
    summary: 'Collection Versions list',
    description: 'Returns a list of public collection Versions',
    successDescription: 'OK. An array of versions',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(CollectionVersionsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/versions/{version_id}',
    tags: ['collections'],
    summary: 'Collection Version details',
    description: 'View details for a certain version of a collection',
    successDescription: 'OK. Collection for that version',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      version_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(CollectionCompleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
