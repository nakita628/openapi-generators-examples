import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductVariantAddSchema } from '../components'

export const postProductVariantAddJson = os
  .route({
    method: 'POST',
    path: '/product.variant.add.json',
    tags: ['product'],
    description: 'Add variant to product.',
    successDescription: 'successful operation',
  })
  .input(ProductVariantAddSchema)
  .output(
    type({
      'result?': type({ 'product_variant_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
