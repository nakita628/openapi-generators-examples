import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SearchResultOfTrendingEntrySchema,
  TrendingTrendingCategoriesSchema,
  TrendingTrendingDetailSchema,
} from '../components'

const t = initTRPC.create()

export const TrendingRouter = t.router({
  getTrendingCategories: t.procedure
    .output(
      v.partial(
        v.object({
          Response: TrendingTrendingCategoriesSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendingCategoriesCategoryIdPageNumber: t.procedure
    .input(
      v.object({
        categoryId: v.string(),
        pageNumber: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: SearchResultOfTrendingEntrySchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendingDetailsTrendingEntryTypeIdentifier: t.procedure
    .input(
      v.object({
        identifier: v.string(),
        trendingEntryType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The known entity types that you can have returned from Trending.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: TrendingTrendingDetailSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
