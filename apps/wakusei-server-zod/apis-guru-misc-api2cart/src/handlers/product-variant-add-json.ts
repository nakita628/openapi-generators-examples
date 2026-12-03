import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductVariantAddSchema } from '../components'

export const postProductVariantAddJson = os
  .route({
    method: 'POST',
    path: '/product.variant.add.json',
    tags: ['product'],
    description: 'Add variant to product.',
    successDescription: 'successful operation',
  })
  .input(ProductVariantAddSchema)
  .output(
    z.object({
      result: z.object({ product_variant_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
