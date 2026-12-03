import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ url: v.string() }))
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
  .input(v.object({ url: v.string(), size: v.optional(v.string()) }))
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
    v.object({
      keyword: v.string(),
      domainCode: v.string(),
      sortBy: v.optional(v.optional(v.string(), 'relevanceblender')),
      numberOfProducts: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
