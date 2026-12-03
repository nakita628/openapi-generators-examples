import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCartGiftcardCountJson = os
  .route({
    method: 'GET',
    path: '/cart.giftcard.count.json',
    tags: ['cart'],
    description: 'Get gift cards count.',
    successDescription: 'successful operation',
  })
  .input(type({ 'store_id?': type('string') }))
  .output(
    type({
      'result?': type({ 'gift_cards_count?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
