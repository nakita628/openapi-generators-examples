import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseOrderTransactionListSchema } from '../components'

export const getOrderTransactionListJson = os
  .route({
    method: 'GET',
    path: '/order.transaction.list.json',
    tags: ['order'],
    description: 'Retrieve list of order transaction',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      order_ids: type('string'),
      'store_id?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'page_cursor?': type('string'),
    }),
  )
  .output(ModelResponseOrderTransactionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
