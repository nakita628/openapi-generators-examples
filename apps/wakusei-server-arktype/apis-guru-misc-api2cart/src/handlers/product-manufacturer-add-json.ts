import { os } from '@orpc/server'
import { type } from 'arktype'

export const postProductManufacturerAddJson = os
  .route({
    method: 'POST',
    path: '/product.manufacturer.add.json',
    tags: ['product'],
    description: 'Add manufacturer to store and assign to product',
    successDescription: 'successful operation',
  })
  .input(type({ product_id: type('string'), manufacturer: type('string') }))
  .output(
    type({
      'result?': type({ 'manufacturer_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
