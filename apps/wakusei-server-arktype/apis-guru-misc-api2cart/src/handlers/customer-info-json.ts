import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerSchema } from '../components'

export const getCustomerInfoJson = os
  .route({
    method: 'GET',
    path: '/customer.info.json',
    tags: ['customer'],
    description: "Get customers' details from store.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': CustomerSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
