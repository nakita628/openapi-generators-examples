import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProductVariantCountJson = os
  .route({
    method: 'GET',
    path: '/product.variant.count.json',
    tags: ['product'],
    description: 'Get count variants.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'category_id?': type('string'),
      product_id: type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'variants_count?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
