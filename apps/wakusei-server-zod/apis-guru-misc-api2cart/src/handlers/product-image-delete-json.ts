import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteProductImageDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.image.delete.json',
    tags: ['product'],
    description: 'Delete image',
    successDescription: 'successful operation',
  })
  .input(z.object({ product_id: z.string(), id: z.string(), store_id: z.string().exactOptional() }))
  .output(
    z.object({
      result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
