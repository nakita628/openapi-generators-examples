import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ url: type('string') }))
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
  .input(type({ url: type('string'), 'size?': type('string') }))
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
    type({
      keyword: type('string'),
      domainCode: type('string'),
      'sortBy?': type('string'),
      'numberOfProducts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
