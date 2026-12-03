import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCartGiftcardCountJson = os
  .route({
    method: 'GET',
    path: '/cart.giftcard.count.json',
    tags: ['cart'],
    description: 'Get gift cards count.',
    successDescription: 'successful operation',
  })
  .input(v.object({ store_id: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ gift_cards_count: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
