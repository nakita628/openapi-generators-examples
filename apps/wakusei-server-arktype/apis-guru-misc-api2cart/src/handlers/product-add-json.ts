import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductAddSchema } from '../components'

export const postProductAddJson = os
  .route({
    method: 'POST',
    path: '/product.add.json',
    tags: ['product'],
    description: 'Add new product to store.',
    successDescription: 'successful operation',
  })
  .input(ProductAddSchema)
  .output(
    type({
      'result?': type({ 'product_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
