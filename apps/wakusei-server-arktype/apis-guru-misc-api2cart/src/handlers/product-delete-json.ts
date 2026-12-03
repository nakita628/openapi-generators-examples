import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteProductDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.delete.json',
    tags: ['product'],
    description: 'Product delete',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'result?': type({ 'delete_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
