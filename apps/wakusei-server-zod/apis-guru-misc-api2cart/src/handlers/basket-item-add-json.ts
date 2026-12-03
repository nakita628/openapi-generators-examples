import { os } from '@orpc/server'
import * as z from 'zod'

export const postBasketItemAddJson = os
  .route({
    method: 'POST',
    path: '/basket.item.add.json',
    tags: ['basket'],
    description: 'Add item to basket',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      customer_id: z.string(),
      product_id: z.string(),
      variant_id: z.string().exactOptional(),
      quantity: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ added: z.boolean().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
