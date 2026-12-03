import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductPriceUpdateSchema } from '../components'

export const putProductPriceUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.price.update.json',
    tags: ['product'],
    description: 'Update some prices of the product.',
    successDescription: 'successful operation',
  })
  .input(ProductPriceUpdateSchema)
  .output(
    type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
