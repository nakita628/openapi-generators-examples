import { os } from '@orpc/server'
import * as z from 'zod'

export const getProductVariantCountJson = os
  .route({
    method: 'GET',
    path: '/product.variant.count.json',
    tags: ['product'],
    description: 'Get count variants.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      category_id: z.string().exactOptional(),
      product_id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ variants_count: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
