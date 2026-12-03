import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
      page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      order: z
        .enum(['published_date', 'modified_date', 'views', 'shares', 'cites'])
        .default('published_date')
        .exactOptional(),
      order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      published_since: z.string().exactOptional(),
      modified_since: z.string().exactOptional(),
      group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      resource_doi: z.string().exactOptional(),
      doi: z.string().exactOptional(),
      handle: z.string().exactOptional(),
    }),
  )
  .output(z.array(CollectionSchema))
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
  .output(z.array(CollectionSchema))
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
  .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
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
    z.object({
      collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
      page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
    }),
  )
  .output(z.array(ArticleSchema))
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
  .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .output(z.array(CollectionVersionsSchema))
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
    z.object({
      collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    }),
  )
  .output(CollectionCompleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
