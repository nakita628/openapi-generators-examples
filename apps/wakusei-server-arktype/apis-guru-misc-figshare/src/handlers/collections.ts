import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': type("'published_date' | 'modified_date' | 'views' | 'shares' | 'cites'"),
      'order_direction?': type("'asc' | 'desc'"),
      'institution?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'published_since?': type('string'),
      'modified_since?': type('string'),
      'group?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'resource_doi?': type('string'),
      'doi?': type('string'),
      'handle?': type('string'),
    }),
  )
  .output(type(CollectionSchema).array())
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
  .output(type(CollectionSchema).array())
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    }),
  )
  .output(type(ArticleSchema).array())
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(CollectionVersionsSchema).array())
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      version_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(CollectionCompleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
