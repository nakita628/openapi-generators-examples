import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCategoryAssignJson = os
  .route({
    method: 'POST',
    path: '/category.assign.json',
    tags: ['category'],
    description: 'Assign category to product',
    successDescription: 'successful operation',
  })
  .input(
    type({ product_id: type('string'), category_id: type('string'), 'store_id?': type('string') }),
  )
  .output(
    type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
