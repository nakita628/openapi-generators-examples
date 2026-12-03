import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BuyRecommendationResponseSchema,
  KeywordSearchResponseSchema,
  ProductDetailsResponseSchema,
  SortOptionResponseSchema,
} from './components'

export const contract = {
  getAmzAmazonLookupBuyRecommendations: oc
    .route({
      method: 'GET',
      path: '/amz/amazon-lookup-buy-recommendations',
      tags: ['amz'],
      summary: 'request buy recommendations to a given product',
      successDescription: 'successful operation',
    })
    .input(type({ url: type('string') }))
    .output(BuyRecommendationResponseSchema),
  getAmzAmazonLookupProduct: oc
    .route({
      method: 'GET',
      path: '/amz/amazon-lookup-product',
      tags: ['amz'],
      summary: 'lookup product information',
      successDescription: 'successful operation',
    })
    .input(type({ url: type('string'), 'size?': type('string') }))
    .output(ProductDetailsResponseSchema),
  getAmzAmazonSearchByKeyword: oc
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
    .output(KeywordSearchResponseSchema),
  getAmzSortOptions: oc
    .route({
      method: 'GET',
      path: '/amz/sort-options',
      tags: ['amz'],
      summary: 'request available sort options to use in keyword search',
      successDescription: 'successful operation',
    })
    .output(SortOptionResponseSchema),
}
