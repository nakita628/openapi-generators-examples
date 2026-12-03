import { os } from '@orpc/server'
import * as z from 'zod'

export const postProductStoreAssignJson = os
  .route({
    method: 'POST',
    path: '/product.store.assign.json',
    tags: ['product'],
    description: 'Assign product to store',
    successDescription: 'successful operation',
  })
  .input(z.object({ product_id: z.string(), store_id: z.string() }))
  .output(
    z.object({
      result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
