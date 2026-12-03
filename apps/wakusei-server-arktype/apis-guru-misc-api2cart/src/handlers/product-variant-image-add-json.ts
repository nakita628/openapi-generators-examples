import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductVariantImageAddSchema } from '../components'

export const postProductVariantImageAddJson = os
  .route({
    method: 'POST',
    path: '/product.variant.image.add.json',
    tags: ['product'],
    description: 'Add image to product',
    successDescription: 'successful operation',
  })
  .input(ProductVariantImageAddSchema)
  .output(
    type({
      'result?': type({ 'id?': 'string', 'image_path?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
