import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseCustomerListSchema } from '../components'

export const getCustomerListJson = os
  .route({
    method: 'GET',
    path: '/customer.list.json',
    tags: ['customer'],
    description: 'Get list of customers from store.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'page_cursor?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'group_id?': type('string'),
      'store_id?': type('string'),
      'customer_list_id?': type('string'),
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ModelResponseCustomerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
