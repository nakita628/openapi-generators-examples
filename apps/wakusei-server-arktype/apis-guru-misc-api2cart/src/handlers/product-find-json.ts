import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProductFindJson = os
  .route({
    method: 'GET',
    path: '/product.find.json',
    tags: ['product'],
    description: 'Search product in store catalog. "Apple" is specified here by default.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      find_value: type('string'),
      'find_where?': type('string'),
      'find_params?': type('string'),
      'find_what?': type('string'),
      'lang_id?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({
        'product?': type(
          type({
            'description?': 'string',
            'id?': 'string',
            'name?': 'string',
            'price?': 'number',
          }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
