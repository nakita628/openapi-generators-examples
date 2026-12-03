import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductPriceAddSchema } from '../components'

export const postProductPriceAddJson = os
  .route({
    method: 'POST',
    path: '/product.price.add.json',
    tags: ['product'],
    description: 'Add some prices to the product.',
    successDescription: 'successful operation',
  })
  .input(ProductPriceAddSchema)
  .output(
    type({
      'result?': type({ 'status?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
