import { os } from '@orpc/server'
import * as z from 'zod'

export const postProductOptionValueAssignJson = os
  .route({
    method: 'POST',
    path: '/product.option.value.assign.json',
    tags: ['product'],
    description: 'Assign product option item from product.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      product_option_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      option_value_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      clear_cache: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ product_option_value_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
