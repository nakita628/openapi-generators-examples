import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCartListJson = os
  .route({
    method: 'GET',
    path: '/cart.list.json',
    tags: ['cart'],
    description: 'Get list of supported carts',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({
        'supported_carts?': type(
          type({
            'cart_id?': 'string',
            'cart_name?': 'string',
            'cart_versions?': 'string',
            'params?': 'string[]',
          }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
