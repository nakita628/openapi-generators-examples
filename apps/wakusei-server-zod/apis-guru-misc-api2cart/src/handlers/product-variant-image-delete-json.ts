import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteProductVariantImageDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.variant.image.delete.json',
    tags: ['product'],
    description: 'Delete  image to product',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      product_id: z.string(),
      product_variant_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
