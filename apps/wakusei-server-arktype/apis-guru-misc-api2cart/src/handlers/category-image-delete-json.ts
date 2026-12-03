import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteCategoryImageDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/category.image.delete.json',
    tags: ['category'],
    description: 'Delete image',
    successDescription: 'successful operation',
  })
  .input(
    type({ category_id: type('string'), image_id: type('string'), 'store_id?': type('string') }),
  )
  .output(
    type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
