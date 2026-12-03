import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteCategoryImageDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/category.image.delete.json',
    tags: ['category'],
    description: 'Delete image',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      category_id: z.string(),
      image_id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
