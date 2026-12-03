import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCartGiftcardAddJson = os
  .route({
    method: 'POST',
    path: '/cart.giftcard.add.json',
    tags: ['cart'],
    description: 'Create new gift card',
    successDescription: 'successful operation',
  })
  .input(
    type({
      amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'code?': type('string'),
      'owner_email?': type('string'),
      'recipient_email?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'code?': 'string', 'id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
