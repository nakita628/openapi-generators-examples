import { os } from '@orpc/server'
import * as z from 'zod'

export const putProductOptionValueUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.option.value.update.json',
    tags: ['product'],
    description: 'Update product option item from option.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      product_id: z.string(),
      option_id: z.string(),
      option_value_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      option_value: z.string(),
      price: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quantity: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      clear_cache: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
