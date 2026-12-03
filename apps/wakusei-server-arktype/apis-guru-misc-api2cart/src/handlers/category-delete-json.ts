import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteCategoryDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/category.delete.json',
    tags: ['category'],
    description: 'Delete category in store',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'result?': type({ 'deleted?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
