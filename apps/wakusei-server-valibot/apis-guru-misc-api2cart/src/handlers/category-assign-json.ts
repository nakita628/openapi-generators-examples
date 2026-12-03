import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCategoryAssignJson = os
  .route({
    method: 'POST',
    path: '/category.assign.json',
    tags: ['category'],
    description: 'Assign category to product',
    successDescription: 'successful operation',
  })
  .input(
    v.object({ product_id: v.string(), category_id: v.string(), store_id: v.optional(v.string()) }),
  )
  .output(
    v.partial(
      v.object({
        result: v.object({}),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
