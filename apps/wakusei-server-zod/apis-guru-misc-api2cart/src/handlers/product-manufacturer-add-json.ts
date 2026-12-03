import { os } from '@orpc/server'
import * as z from 'zod'

export const postProductManufacturerAddJson = os
  .route({
    method: 'POST',
    path: '/product.manufacturer.add.json',
    tags: ['product'],
    description: 'Add manufacturer to store and assign to product',
    successDescription: 'successful operation',
  })
  .input(z.object({ product_id: z.string(), manufacturer: z.string() }))
  .output(
    z.object({
      result: z.object({ manufacturer_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
