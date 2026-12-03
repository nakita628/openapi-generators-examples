import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BuyRecommendationResponseSchema,
  KeywordSearchResponseSchema,
  ProductDetailsResponseSchema,
  SortOptionResponseSchema,
} from '../components'

export const getAmzAmazonLookupBuyRecommendations = os
  .route({
    method: 'GET',
    path: '/amz/amazon-lookup-buy-recommendations',
    tags: ['amz'],
    summary: 'request buy recommendations to a given product',
    successDescription: 'successful operation',
  })
  .input(z.object({ url: z.string() }))
  .output(BuyRecommendationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmzAmazonLookupProduct = os
  .route({
    method: 'GET',
    path: '/amz/amazon-lookup-product',
    tags: ['amz'],
    summary: 'lookup product information',
    successDescription: 'successful operation',
  })
  .input(z.object({ url: z.string(), size: z.string().exactOptional() }))
  .output(ProductDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmzAmazonSearchByKeyword = os
  .route({
    method: 'GET',
    path: '/amz/amazon-search-by-keyword',
    tags: ['amz'],
    summary: 'fetch results auf a keyword search on Amazon',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      keyword: z.string(),
      domainCode: z.string(),
      sortBy: z.string().default('relevanceblender').exactOptional(),
      numberOfProducts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(KeywordSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmzSortOptions = os
  .route({
    method: 'GET',
    path: '/amz/sort-options',
    tags: ['amz'],
    summary: 'request available sort options to use in keyword search',
    successDescription: 'successful operation',
  })
  .output(SortOptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
