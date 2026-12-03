import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteProductImageDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.image.delete.json',
    tags: ['product'],
    description: 'Delete image',
    successDescription: 'successful operation',
  })
  .input(type({ product_id: type('string'), id: type('string'), 'store_id?': type('string') }))
  .output(
    type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
