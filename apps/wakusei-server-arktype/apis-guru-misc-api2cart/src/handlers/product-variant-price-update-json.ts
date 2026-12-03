import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductVariantPriceUpdateSchema } from '../components'

export const putProductVariantPriceUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.variant.price.update.json',
    tags: ['product'],
    description: 'Update some prices of the product variant.',
    successDescription: 'successful operation',
  })
  .input(ProductVariantPriceUpdateSchema)
  .output(
    type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
