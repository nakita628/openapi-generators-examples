import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteCategoryImageDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/category.image.delete.json',
    tags: ['category'],
    description: 'Delete image',
    successDescription: 'successful operation',
  })
  .input(
    v.object({ category_id: v.string(), image_id: v.string(), store_id: v.optional(v.string()) }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ deleted: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
