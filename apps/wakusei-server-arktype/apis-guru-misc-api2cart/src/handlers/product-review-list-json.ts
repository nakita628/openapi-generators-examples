import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductReviewSchema } from '../components'

export const getProductReviewListJson = os
  .route({
    method: 'GET',
    path: '/product.review.list.json',
    tags: ['product'],
    description: 'Get reviews of a specific product.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      product_id: type('string'),
      'ids?': type('string'),
      'store_id?': type('string'),
      'status?': type('string'),
      'params?': type('string'),
      'exclude?': type('string'),
      'response_fields?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({
        'reviews?': type(ProductReviewSchema).array(),
        'total_count?': 'number.integer',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
