import { os } from '@orpc/server'
import { type } from 'arktype'
import { BrandSchema } from '../components'

export const getProductBrandListJson = os
  .route({
    method: 'GET',
    path: '/product.brand.list.json',
    tags: ['product'],
    description: 'Get list of brands from your store.',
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
      'brand_ids?': type('string'),
      'exclude?': type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'response_fields?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'product?': type(BrandSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
