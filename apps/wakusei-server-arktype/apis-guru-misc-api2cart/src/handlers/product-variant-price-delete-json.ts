import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteProductVariantPriceDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.variant.price.delete.json',
    tags: ['product'],
    description: 'Delete some prices of the product variant.',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string'), 'group_prices?': type('string') }))
  .output(
    type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
