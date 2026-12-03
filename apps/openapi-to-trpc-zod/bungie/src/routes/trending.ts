import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SearchResultOfTrendingEntrySchema,
  TrendingTrendingCategoriesSchema,
  TrendingTrendingDetailSchema,
} from '../components'

const t = initTRPC.create()

export const TrendingRouter = t.router({
  getTrendingCategories: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendingCategoriesCategoryIdPageNumber: t.procedure
    .input(z.object({ categoryId: z.string(), pageNumber: z.int32() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendingDetailsTrendingEntryTypeIdentifier: t.procedure
    .input(
      z.object({
        identifier: z.string(),
        trendingEntryType: z
          .int32()
          .meta({
            description: 'The known entity types that you can have returned from Trending.',
          }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
