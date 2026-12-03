import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteCategoryDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/category.delete.json',
    tags: ['category'],
    description: 'Delete category in store',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
