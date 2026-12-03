import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCustomerCountJson = os
  .route({
    method: 'GET',
    path: '/customer.count.json',
    tags: ['customer'],
    description: 'Get number of customers from store.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'group_id?': type('string'),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'store_id?': type('string'),
      'customer_list_id?': type('string'),
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'customers_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
