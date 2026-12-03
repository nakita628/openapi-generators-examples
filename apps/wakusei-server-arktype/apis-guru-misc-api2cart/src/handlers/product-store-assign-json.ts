import { os } from '@orpc/server'
import { type } from 'arktype'

export const postProductStoreAssignJson = os
  .route({
    method: 'POST',
    path: '/product.store.assign.json',
    tags: ['product'],
    description: 'Assign product to store',
    successDescription: 'successful operation',
  })
  .input(type({ product_id: type('string'), store_id: type('string') }))
  .output(
    type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
