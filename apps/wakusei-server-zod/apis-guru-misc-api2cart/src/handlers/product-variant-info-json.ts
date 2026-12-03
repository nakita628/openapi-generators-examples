import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductSchema } from '../components'

export const getProductVariantInfoJson = os
  .route({
    method: 'GET',
    path: '/product.variant.info.json',
    tags: ['product'],
    description: 'Get variant info.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      params: z.string().default('id,name,description,price').exactOptional(),
      exclude: z.string().exactOptional(),
      id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: ProductSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
