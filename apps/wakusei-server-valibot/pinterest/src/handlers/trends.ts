import { os } from '@orpc/server'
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
  .input(v.object({ region: ProductCategoryRegionSchema }))
  .output(v.array(TrendsEditorialSchema))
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
    v.object({
      region: TrendsSupportedRegionSchema,
      trend_type: TrendTypeSchema,
      interests: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TrendsL1InterestSchema),
        ),
      ),
      genders: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TrendsGenderFilterSchema),
        ),
      ),
      ages: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TrendsAgeBucketSchema),
        ),
      ),
      include_keywords: v.optional(KeywordListSchema),
      normalize_against_group: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      include_demographics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      product_categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ProductCategoryEnumSchema),
        v.minLength(1),
        v.maxLength(20),
      ),
      region: ProductCategoryRegionSchema,
      lookback_window: v.optional(
        v.pipe(
          v.optional(ProductCategoryDetailLookbackWindowSchema, '365'),
          v.metadata({ default: 365 }),
        ),
      ),
      engagement_type: v.optional(v.optional(ProductCategoriesEngagementTypeSchema, 'ENGAGEMENT')),
    }),
  )
  .output(v.array(ProductCategoryDetailsSchema))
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
    v.object({
      region: ProductCategoryRegionSchema,
      verticals: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VerticalProductCategorySchema),
        ),
      ),
      ages: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AgeTrendsBucketSchema),
        ),
      ),
      genders: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(GenderBucketSchema),
        ),
      ),
      engagement_type: v.optional(v.optional(ProductCategoriesEngagementTypeSchema, 'ENGAGEMENT')),
    }),
  )
  .output(v.array(TrendingProductCategorySchema))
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
    v.object({ interest: v.optional(InterestsEnumSchema), region: ProductCategoryRegionSchema }),
  )
  .output(v.array(FeaturedTrendSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
