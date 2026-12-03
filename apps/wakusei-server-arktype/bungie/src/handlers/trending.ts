import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Response?': TrendingTrendingCategoriesSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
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
    type({
      categoryId: type('string'),
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(
    type({
      'Response?': SearchResultOfTrendingEntrySchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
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
    type({
      identifier: type('string'),
      trendingEntryType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The known entity types that you can have returned from Trending.'),
    }),
  )
  .output(
    type({
      'Response?': TrendingTrendingDetailSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
