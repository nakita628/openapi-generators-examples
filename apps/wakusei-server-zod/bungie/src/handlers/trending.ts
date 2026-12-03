import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Response: TrendingTrendingCategoriesSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      categoryId: z.string(),
      pageNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(
    z.object({
      Response: SearchResultOfTrendingEntrySchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      identifier: z.string(),
      trendingEntryType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The known entity types that you can have returned from Trending.' }),
    }),
  )
  .output(
    z.object({
      Response: TrendingTrendingDetailSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
