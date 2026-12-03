import { os } from '@orpc/server'
import * as z from 'zod'

export const postCategoryUnassignJson = os
  .route({
    method: 'POST',
    path: '/category.unassign.json',
    tags: ['category'],
    description: 'Unassign category to product',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      category_id: z.string(),
      product_id: z.string(),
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
