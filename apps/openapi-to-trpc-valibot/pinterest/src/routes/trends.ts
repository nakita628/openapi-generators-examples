import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ region: ProductCategoryRegionSchema }))
    .output(v.array(TrendsEditorialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsKeywordsRegionTopTrendType: t.procedure
    .input(
      v.object({
        region: TrendsSupportedRegionSchema,
        trend_type: TrendTypeSchema,
        interests: v.optional(v.array(TrendsL1InterestSchema)),
        genders: v.optional(v.array(TrendsGenderFilterSchema)),
        ages: v.optional(v.array(TrendsAgeBucketSchema)),
        include_keywords: v.optional(KeywordListSchema),
        normalize_against_group: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 50),
        include_demographics: v.optional(v.boolean(), false),
      }),
    )
    .output(TrendingKeywordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsProductCategoriesDetails: t.procedure
    .input(
      v.object({
        product_categories: v.pipe(
          v.array(ProductCategoryEnumSchema),
          v.minLength(1),
          v.maxLength(20),
        ),
        region: ProductCategoryRegionSchema,
        lookback_window: v.optional(ProductCategoryDetailLookbackWindowSchema, 365),
        engagement_type: v.optional(ProductCategoriesEngagementTypeSchema, 'ENGAGEMENT'),
      }),
    )
    .output(v.array(ProductCategoryDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsProductCategoriesTrending: t.procedure
    .input(
      v.object({
        region: ProductCategoryRegionSchema,
        verticals: v.optional(v.array(VerticalProductCategorySchema)),
        ages: v.optional(v.array(AgeTrendsBucketSchema)),
        genders: v.optional(v.array(GenderBucketSchema)),
        engagement_type: v.optional(ProductCategoriesEngagementTypeSchema, 'ENGAGEMENT'),
      }),
    )
    .output(v.array(TrendingProductCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsTopicsFeatured: t.procedure
    .input(
      v.object({ interest: v.optional(InterestsEnumSchema), region: ProductCategoryRegionSchema }),
    )
    .output(v.array(FeaturedTrendSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
