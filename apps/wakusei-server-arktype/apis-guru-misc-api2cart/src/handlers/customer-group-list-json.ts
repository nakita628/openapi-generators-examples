import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseCustomerGroupListSchema } from '../components'

export const getCustomerGroupListJson = os
  .route({
    method: 'GET',
    path: '/customer.group.list.json',
    tags: ['customer'],
    description: 'Get list of customers groups.',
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
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'group_ids?': type('string'),
      'params?': type('string'),
      'exclude?': type('string'),
      'response_fields?': type('string'),
    }),
  )
  .output(ModelResponseCustomerGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
