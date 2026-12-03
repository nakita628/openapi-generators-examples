import { os } from '@orpc/server'
import * as z from 'zod'

export const postCategoryAssignJson = os
  .route({
    method: 'POST',
    path: '/category.assign.json',
    tags: ['category'],
    description: 'Assign category to product',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      product_id: z.string(),
      category_id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({}).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
