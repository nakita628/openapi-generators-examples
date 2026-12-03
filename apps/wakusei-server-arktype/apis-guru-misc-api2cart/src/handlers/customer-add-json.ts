import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerAddSchema } from '../components'

export const postCustomerAddJson = os
  .route({
    method: 'POST',
    path: '/customer.add.json',
    tags: ['customer'],
    description: 'Add customer into store.',
    successDescription: 'successful operation',
  })
  .input(CustomerAddSchema)
  .output(
    type({
      'result?': type({ 'customer_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
