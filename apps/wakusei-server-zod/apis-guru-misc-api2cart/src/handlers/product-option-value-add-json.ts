import { os } from '@orpc/server'
import * as z from 'zod'

export const postProductOptionValueAddJson = os
  .route({
    method: 'POST',
    path: '/product.option.value.add.json',
    tags: ['product'],
    description: 'Add product option item from option.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      product_id: z.string(),
      option_id: z.string(),
      option_value: z.string(),
      sort_order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      clear_cache: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ option_value_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
