import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteProductDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.delete.json',
    tags: ['product'],
    description: 'Product delete',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      result: z.object({ delete_items: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
