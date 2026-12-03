import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SearchResultOfTrendingEntrySchema,
  TrendingTrendingCategoriesSchema,
  TrendingTrendingDetailSchema,
} from '../components'

export const getTrendingCategories = os
  .route({
    method: 'GET',
    path: '/Trending/Categories/',
    tags: ['Trending'],
    description:
      'Returns trending items for Bungie.net, collapsed into the first page of items per category. For pagination within a category, call GetTrendingCategory.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    v.partial(
      v.object({
        Response: TrendingTrendingCategoriesSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrendingCategoriesCategoryIdPageNumber = os
  .route({
    method: 'GET',
    path: '/Trending/Categories/{categoryId}/{pageNumber}/',
    tags: ['Trending'],
    description: 'Returns paginated lists of trending items for a category.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      categoryId: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: SearchResultOfTrendingEntrySchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrendingDetailsTrendingEntryTypeIdentifier = os
  .route({
    method: 'GET',
    path: '/Trending/Details/{trendingEntryType}/{identifier}/',
    tags: ['Trending'],
    description:
      'Returns the detailed results for a specific trending entry. Note that trending entries are uniquely identified by a combination of *both* the TrendingEntryType *and* the identifier: the identifier alone is not guaranteed to be globally unique.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      identifier: v.string(),
      trendingEntryType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The known entity types that you can have returned from Trending.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: TrendingTrendingDetailSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
