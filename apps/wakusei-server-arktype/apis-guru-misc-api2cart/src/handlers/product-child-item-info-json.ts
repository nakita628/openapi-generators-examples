import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChildSchema } from '../components'

export const getProductChildItemInfoJson = os
  .route({
    method: 'GET',
    path: '/product.child_item.info.json',
    tags: ['product'],
    description: 'Get child for specific product.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      product_id: type('string'),
      id: type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'currency_id?': type('string'),
    }),
  )
  .output(
    type({ 'result?': ChildSchema, 'return_code?': 'number.integer', 'return_message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
