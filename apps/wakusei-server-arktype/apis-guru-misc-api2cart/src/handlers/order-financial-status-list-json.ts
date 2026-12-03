import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOrderFinancialStatusListJson = os
  .route({
    method: 'GET',
    path: '/order.financial_status.list.json',
    tags: ['order'],
    description: 'Retrieve list of financial statuses',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({
        'order_financial_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
