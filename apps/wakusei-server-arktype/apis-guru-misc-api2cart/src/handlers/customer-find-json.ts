import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCustomerFindJson = os
  .route({
    method: 'GET',
    path: '/customer.find.json',
    tags: ['customer'],
    description: 'Find customers in store.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      find_value: type('string'),
      'find_where?': type('string'),
      'find_params?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({
        'email?': 'string',
        'first_name?': 'string',
        'id?': 'string',
        'last_name?': 'string',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
