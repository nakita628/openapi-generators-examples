import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AgeTrendsBucketSchema,
  FeaturedTrendSchema,
  GenderBucketSchema,
  InterestsEnumSchema,
  KeywordListSchema,
  ProductCategoriesEngagementTypeSchema,
  ProductCategoryDetailLookbackWindowSchema,
  ProductCategoryDetailsSchema,
  ProductCategoryEnumSchema,
  ProductCategoryRegionSchema,
  TrendTypeSchema,
  TrendingKeywordsResponseSchema,
  TrendingProductCategorySchema,
  TrendsAgeBucketSchema,
  TrendsEditorialSchema,
  TrendsGenderFilterSchema,
  TrendsL1InterestSchema,
  TrendsSupportedRegionSchema,
  VerticalProductCategorySchema,
} from '../components'

const t = initTRPC.create()

export const trendsRouter = t.router({
  getTrendsEditorialArticles: t.procedure
    .input(z.object({ region: ProductCategoryRegionSchema }))
    .output(z.array(TrendsEditorialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsKeywordsRegionTopTrendType: t.procedure
    .input(
      z.object({
        region: TrendsSupportedRegionSchema,
        trend_type: TrendTypeSchema,
        interests: z.array(TrendsL1InterestSchema).exactOptional(),
        genders: z.array(TrendsGenderFilterSchema).exactOptional(),
        ages: z.array(TrendsAgeBucketSchema).exactOptional(),
        include_keywords: KeywordListSchema.exactOptional(),
        normalize_against_group: z.boolean().default(false).exactOptional(),
        limit: z.int().min(1).max(50).default(50).exactOptional(),
        include_demographics: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TrendingKeywordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsProductCategoriesDetails: t.procedure
    .input(
      z.object({
        product_categories: z.array(ProductCategoryEnumSchema).min(1).max(20),
        region: ProductCategoryRegionSchema,
        lookback_window: ProductCategoryDetailLookbackWindowSchema.default(365).exactOptional(),
        engagement_type:
          ProductCategoriesEngagementTypeSchema.default('ENGAGEMENT').exactOptional(),
      }),
    )
    .output(z.array(ProductCategoryDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsProductCategoriesTrending: t.procedure
    .input(
      z.object({
        region: ProductCategoryRegionSchema,
        verticals: z.array(VerticalProductCategorySchema).exactOptional(),
        ages: z.array(AgeTrendsBucketSchema).exactOptional(),
        genders: z.array(GenderBucketSchema).exactOptional(),
        engagement_type:
          ProductCategoriesEngagementTypeSchema.default('ENGAGEMENT').exactOptional(),
      }),
    )
    .output(z.array(TrendingProductCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsTopicsFeatured: t.procedure
    .input(
      z.object({
        interest: InterestsEnumSchema.exactOptional(),
        region: ProductCategoryRegionSchema,
      }),
    )
    .output(z.array(FeaturedTrendSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
