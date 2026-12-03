import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductOptionSchema } from '../components'

export const getProductOptionListJson = os
  .route({
    method: 'GET',
    path: '/product.option.list.json',
    tags: ['product'],
    description: 'Get list of options.',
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
      'response_fields?': type('string'),
      'product_id?': type('string'),
      'lang_id?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'option?': type(ProductOptionSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
