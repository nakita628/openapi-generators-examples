import { os } from '@orpc/server'
import * as z from 'zod'

export const postProductAttributeValueSetJson = os
  .route({
    method: 'POST',
    path: '/product.attribute.value.set.json',
    tags: ['product'],
    description: 'Set attribute value to product.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      product_id: z.string(),
      attribute_id: z.string().exactOptional(),
      attribute_group_id: z.string().exactOptional(),
      attribute_name: z.string().exactOptional(),
      value: z.string().exactOptional(),
      value_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      lang_id: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          attribute_id: z.string().exactOptional(),
          product_id: z.string().exactOptional(),
          value_id: z.string().exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
