import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page_cursor: z.string().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      store_id: z.string().exactOptional(),
      params: z.string().default('id,code,name').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseCartGiftCardListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
