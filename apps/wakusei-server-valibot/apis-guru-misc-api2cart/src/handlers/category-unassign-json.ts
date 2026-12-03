import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCategoryUnassignJson = os
  .route({
    method: 'POST',
    path: '/category.unassign.json',
    tags: ['category'],
    description: 'Unassign category to product',
    successDescription: 'successful operation',
  })
  .input(
    v.object({ category_id: v.string(), product_id: v.string(), store_id: v.optional(v.string()) }),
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
