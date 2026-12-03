import { os } from '@orpc/server'
import * as z from 'zod'

export const putProductImageUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.image.update.json',
    tags: ['product'],
    description: 'Update details of image',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      product_id: z.string(),
      image_name: z.string().exactOptional(),
      type: z.string().default('additional').exactOptional(),
      label: z.string().exactOptional(),
      position: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      hidden: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
