import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductSchema } from '../components'

export const getProductVariantListJson = os
  .route({
    method: 'GET',
    path: '/product.variant.list.json',
    tags: ['product'],
    description: 'Get list variants.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': type('string'),
      'exclude?': type('string'),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'category_id?': type('string'),
      'product_id?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'variant?': type(ProductSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
