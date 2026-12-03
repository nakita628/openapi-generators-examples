import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductAddSchema } from '../components'

export const postProductAddJson = os
  .route({
    method: 'POST',
    path: '/product.add.json',
    tags: ['product'],
    description: 'Add new product to store.',
    successDescription: 'successful operation',
  })
  .input(ProductAddSchema)
  .output(
    z.object({
      result: z.object({ product_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
