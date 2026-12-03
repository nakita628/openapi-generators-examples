import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseCustomerAttributeListSchema } from '../components'

export const getCustomerAttributeListJson = os
  .route({
    method: 'GET',
    path: '/customer.attribute.list.json',
    tags: ['customer'],
    description: 'Get attributes for specific customer',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': type('string'),
      customer_id: type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'params?': type('string'),
      'exclude?': type('string'),
      'response_fields?': type('string'),
    }),
  )
  .output(ModelResponseCustomerAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
