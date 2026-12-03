import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteProductVariantPriceDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.variant.price.delete.json',
    tags: ['product'],
    description: 'Delete some prices of the product variant.',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string(), group_prices: z.string().exactOptional() }))
  .output(
    z.object({
      result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
