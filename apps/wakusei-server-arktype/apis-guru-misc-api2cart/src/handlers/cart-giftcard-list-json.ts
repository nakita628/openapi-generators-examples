import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseCartGiftCardListSchema } from '../components'

export const getCartGiftcardListJson = os
  .route({
    method: 'GET',
    path: '/cart.giftcard.list.json',
    tags: ['cart'],
    description: 'Get gift cards list.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'page_cursor?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'store_id?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
    }),
  )
  .output(ModelResponseCartGiftCardListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
