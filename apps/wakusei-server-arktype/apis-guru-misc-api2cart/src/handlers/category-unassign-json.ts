import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCategoryUnassignJson = os
  .route({
    method: 'POST',
    path: '/category.unassign.json',
    tags: ['category'],
    description: 'Unassign category to product',
    successDescription: 'successful operation',
  })
  .input(
    type({ category_id: type('string'), product_id: type('string'), 'store_id?': type('string') }),
  )
  .output(
    type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
