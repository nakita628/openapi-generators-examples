import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteProductVariantDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.variant.delete.json',
    tags: ['product'],
    description: 'Delete variant.',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string'), product_id: type('string') }))
  .output(
    type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
