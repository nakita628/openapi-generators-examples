import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOrderStatusListJson = os
  .route({
    method: 'GET',
    path: '/order.status.list.json',
    tags: ['order'],
    description: 'Retrieve list of statuses',
    successDescription: 'successful operation',
  })
  .input(type({ 'store_id?': type('string') }))
  .output(
    type({
      'result?': type({
        'cart_order_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
