import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductVariantImageAddSchema } from '../components'

export const postProductVariantImageAddJson = os
  .route({
    method: 'POST',
    path: '/product.variant.image.add.json',
    tags: ['product'],
    description: 'Add image to product',
    successDescription: 'successful operation',
  })
  .input(ProductVariantImageAddSchema)
  .output(
    z.object({
      result: z
        .object({ id: z.string().exactOptional(), image_path: z.string().exactOptional() })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
