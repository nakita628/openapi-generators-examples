import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductVariantPriceAddSchema } from '../components'

export const postProductVariantPriceAddJson = os
  .route({
    method: 'POST',
    path: '/product.variant.price.add.json',
    tags: ['product'],
    description: 'Add some prices to the product variant.',
    successDescription: 'successful operation',
  })
  .input(ProductVariantPriceAddSchema)
  .output(
    type({
      'result?': type({ 'status?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
