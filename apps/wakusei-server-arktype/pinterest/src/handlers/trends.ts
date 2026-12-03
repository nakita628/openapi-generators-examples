import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ region: ProductCategoryRegionSchema }))
  .output(type(TrendsEditorialSchema).array())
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
    type({
      region: TrendsSupportedRegionSchema,
      trend_type: TrendTypeSchema,
      'interests?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrendsL1InterestSchema).array(),
      ),
      'genders?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrendsGenderFilterSchema).array(),
      ),
      'ages?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrendsAgeBucketSchema).array(),
      ),
      'include_keywords?': KeywordListSchema,
      'normalize_against_group?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'include_demographics?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      product_categories: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ProductCategoryEnumSchema).array()).and(type('1 <= unknown[] <= 20')),
      ),
      region: ProductCategoryRegionSchema,
      'lookback_window?': ProductCategoryDetailLookbackWindowSchema,
      'engagement_type?': ProductCategoriesEngagementTypeSchema,
    }),
  )
  .output(type(ProductCategoryDetailsSchema).array())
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
    type({
      region: ProductCategoryRegionSchema,
      'verticals?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VerticalProductCategorySchema).array(),
      ),
      'ages?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AgeTrendsBucketSchema).array(),
      ),
      'genders?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(GenderBucketSchema).array(),
      ),
      'engagement_type?': ProductCategoriesEngagementTypeSchema,
    }),
  )
  .output(type(TrendingProductCategorySchema).array())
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
  .input(type({ 'interest?': InterestsEnumSchema, region: ProductCategoryRegionSchema }))
  .output(type(FeaturedTrendSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
