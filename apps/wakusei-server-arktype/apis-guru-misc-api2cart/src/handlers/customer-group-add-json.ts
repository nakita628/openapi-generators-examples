import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCustomerGroupAddJson = os
  .route({
    method: 'POST',
    path: '/customer.group.add.json',
    tags: ['customer'],
    description: 'Create customer group.',
    successDescription: 'successful operation',
  })
  .input(type({ name: type('string'), 'store_id?': type('string'), 'stores_ids?': type('string') }))
  .output(
    type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
