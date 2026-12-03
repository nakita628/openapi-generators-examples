import { os } from '@orpc/server'
import * as z from 'zod'

export const getCartGiftcardCountJson = os
  .route({
    method: 'GET',
    path: '/cart.giftcard.count.json',
    tags: ['cart'],
    description: 'Get gift cards count.',
    successDescription: 'successful operation',
  })
  .input(z.object({ store_id: z.string().exactOptional() }))
  .output(
    z.object({
      result: z.object({ gift_cards_count: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
