import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductVariantPriceUpdateSchema } from '../components'

export const putProductVariantPriceUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.variant.price.update.json',
    tags: ['product'],
    description: 'Update some prices of the product variant.',
    successDescription: 'successful operation',
  })
  .input(ProductVariantPriceUpdateSchema)
  .output(
    z.object({
      result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
