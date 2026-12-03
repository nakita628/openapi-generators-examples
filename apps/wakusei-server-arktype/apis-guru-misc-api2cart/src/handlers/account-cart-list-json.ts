import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAccountCartListJson = os
  .route({
    method: 'GET',
    path: '/account.cart.list.json',
    tags: ['account'],
    description: 'Get list of carts.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'params?': type('string'),
      'exclude?': type('string'),
      'request_from_date?': type('string'),
      'request_to_date?': type('string'),
      'store_url?': type('string'),
      'store_key?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({
        'carts?': type(
          type({
            'cart_id?': 'string',
            'id?': 'string',
            'store_key?': 'string',
            'total_calls?': 'string',
            'url?': 'string',
          }),
        ).array(),
        'carts_count?': 'number.integer',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
