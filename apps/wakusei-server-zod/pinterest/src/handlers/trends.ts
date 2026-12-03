import { os } from '@orpc/server'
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

export const getTrendsEditorialArticles = os
  .route({
    method: 'GET',
    path: '/trends/editorial_articles',
    tags: ['trends'],
    summary: 'Returns editorial articles for a given region',
    description:
      '  Get a list of published editorial articles. Translations of the editorials will be provided if available; otherwise, the default language will be English.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ region: ProductCategoryRegionSchema }))
  .output(z.array(TrendsEditorialSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrendsKeywordsRegionTopTrendType = os
  .route({
    method: 'GET',
    path: '/trends/keywords/{region}/top/{trend_type}',
    tags: ['keywords'],
    summary: 'List trending keywords',
    description:
      'Get the top trending search keywords among the Pinterest user audience.\n\nTrending keywords can be used to inform ad targeting, budget strategy, and creative decisions about which products and Pins will resonate with your audience.\n\nGeographic, demographic and interest-based filters are available to narrow down to the top trends among a specific audience. Multiple trend types are supported that can be used to identify newly-popular, evergreen or seasonal keywords.\n\nFor an interactive way to explore this data, please visit [trends.pinterest.com](https://trends.pinterest.com).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      region: TrendsSupportedRegionSchema,
      trend_type: TrendTypeSchema,
      interests: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TrendsL1InterestSchema),
        )
        .exactOptional(),
      genders: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TrendsGenderFilterSchema),
        )
        .exactOptional(),
      ages: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TrendsAgeBucketSchema),
        )
        .exactOptional(),
      include_keywords: KeywordListSchema.exactOptional(),
      normalize_against_group: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(50)
        .exactOptional(),
      include_demographics: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(TrendingKeywordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrendsProductCategoriesDetails = os
  .route({
    method: 'GET',
    path: '/trends/product_categories/details',
    tags: ['trends'],
    summary: 'Get product category details',
    description:
      '  Enables advertisers to retrieve demographic information, related pins, and trend lines for specified product categories',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      product_categories: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ProductCategoryEnumSchema).min(1).max(20),
      ),
      region: ProductCategoryRegionSchema,
      lookback_window: ProductCategoryDetailLookbackWindowSchema.default(365).exactOptional(),
      engagement_type: ProductCategoriesEngagementTypeSchema.default('ENGAGEMENT').exactOptional(),
    }),
  )
  .output(z.array(ProductCategoryDetailsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrendsProductCategoriesTrending = os
  .route({
    method: 'GET',
    path: '/trends/product_categories/trending',
    tags: ['trends'],
    summary: 'Get a list of growing Shopping Product Categories',
    description:
      '  Get a list of growing Shopping Product Categories in ranked order allowing filtering by engagement type, vertical, age, and gender.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      region: ProductCategoryRegionSchema,
      verticals: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VerticalProductCategorySchema),
        )
        .exactOptional(),
      ages: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AgeTrendsBucketSchema),
        )
        .exactOptional(),
      genders: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(GenderBucketSchema),
        )
        .exactOptional(),
      engagement_type: ProductCategoriesEngagementTypeSchema.default('ENGAGEMENT').exactOptional(),
    }),
  )
  .output(z.array(TrendingProductCategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrendsTopicsFeatured = os
  .route({
    method: 'GET',
    path: '/trends/topics/featured',
    tags: ['trends'],
    summary: 'Get featured topics',
    description:
      '  Enables advertisers to pull top five trending topics by interest and market, at full parity with the Pinterest Trends UI.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      interest: InterestsEnumSchema.exactOptional(),
      region: ProductCategoryRegionSchema,
    }),
  )
  .output(z.array(FeaturedTrendSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
