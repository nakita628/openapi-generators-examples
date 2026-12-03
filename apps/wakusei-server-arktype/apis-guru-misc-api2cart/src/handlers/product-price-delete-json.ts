import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteProductPriceDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.price.delete.json',
    tags: ['product'],
    description: 'Delete some prices of the product',
    successDescription: 'successful operation',
  })
  .input(type({ product_id: type('string'), 'group_prices?': type('string') }))
  .output(
    type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
