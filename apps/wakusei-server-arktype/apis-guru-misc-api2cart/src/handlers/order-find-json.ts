import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrderSchema } from '../components'

export const getOrderFindJson = os
  .route({
    method: 'GET',
    path: '/order.find.json',
    tags: ['order'],
    description:
      'This method is deprecated and won\'t be supported in the future. Please use "order.list" instead.',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .input(
    type({
      'customer_id?': type('string'),
      'customer_email?': type('string'),
      'order_status?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': type('string'),
      'exclude?': type('string'),
      'created_to?': type('string'),
      'created_from?': type('string'),
      'modified_to?': type('string'),
      'modified_from?': type('string'),
      'financial_status?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'order?': type(OrderSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
