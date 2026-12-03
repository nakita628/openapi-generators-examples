import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ region: ProductCategoryRegionSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TrendsEditorialSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsKeywordsRegionTopTrendType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: TrendsSupportedRegionSchema,
          trend_type: TrendTypeSchema,
          interests: Schema.optionalKey(Schema.Array(TrendsL1InterestSchema)),
          genders: Schema.optionalKey(Schema.Array(TrendsGenderFilterSchema)),
          ages: Schema.optionalKey(Schema.Array(TrendsAgeBucketSchema)),
          include_keywords: Schema.optionalKey(KeywordListSchema),
          normalize_against_group: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          include_demographics: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrendingKeywordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsProductCategoriesDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_categories: Schema.Array(ProductCategoryEnumSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(20),
          ),
          region: ProductCategoryRegionSchema,
          lookback_window: ProductCategoryDetailLookbackWindowSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(365)),
          ),
          engagement_type: ProductCategoriesEngagementTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ENGAGEMENT')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductCategoryDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsProductCategoriesTrending: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: ProductCategoryRegionSchema,
          verticals: Schema.optionalKey(Schema.Array(VerticalProductCategorySchema)),
          ages: Schema.optionalKey(Schema.Array(AgeTrendsBucketSchema)),
          genders: Schema.optionalKey(Schema.Array(GenderBucketSchema)),
          engagement_type: ProductCategoriesEngagementTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ENGAGEMENT')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrendingProductCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsTopicsFeatured: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interest: Schema.optionalKey(InterestsEnumSchema),
          region: ProductCategoryRegionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FeaturedTrendSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
