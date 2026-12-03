import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteProductVariantDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.variant.delete.json',
    tags: ['product'],
    description: 'Delete variant.',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string(), product_id: z.string() }))
  .output(
    z.object({
      result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
