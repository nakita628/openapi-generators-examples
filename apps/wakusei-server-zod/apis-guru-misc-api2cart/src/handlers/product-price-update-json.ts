import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductPriceUpdateSchema } from '../components'

export const putProductPriceUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.price.update.json',
    tags: ['product'],
    description: 'Update some prices of the product.',
    successDescription: 'successful operation',
  })
  .input(ProductPriceUpdateSchema)
  .output(
    z.object({
      result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
