import { os } from '@orpc/server'
import { type } from 'arktype'

export const postBasketItemAddJson = os
  .route({
    method: 'POST',
    path: '/basket.item.add.json',
    tags: ['basket'],
    description: 'Add item to basket',
    successDescription: 'successful operation',
  })
  .input(
    type({
      customer_id: type('string'),
      product_id: type('string'),
      'variant_id?': type('string'),
      'quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'added?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
