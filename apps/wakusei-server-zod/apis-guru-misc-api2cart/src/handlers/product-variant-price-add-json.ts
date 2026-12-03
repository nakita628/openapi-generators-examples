import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductVariantPriceAddSchema } from '../components'

export const postProductVariantPriceAddJson = os
  .route({
    method: 'POST',
    path: '/product.variant.price.add.json',
    tags: ['product'],
    description: 'Add some prices to the product variant.',
    successDescription: 'successful operation',
  })
  .input(ProductVariantPriceAddSchema)
  .output(
    z.object({
      result: z.object({ status: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
