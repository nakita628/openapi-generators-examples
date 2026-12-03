import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductPriceAddSchema } from '../components'

export const postProductPriceAddJson = os
  .route({
    method: 'POST',
    path: '/product.price.add.json',
    tags: ['product'],
    description: 'Add some prices to the product.',
    successDescription: 'successful operation',
  })
  .input(ProductPriceAddSchema)
  .output(
    z.object({
      result: z.object({ status: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
