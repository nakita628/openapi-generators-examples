import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseOrderAbandonedListSchema } from '../components'

export const getOrderAbandonedListJson = os
  .route({
    method: 'GET',
    path: '/order.abandoned.list.json',
    tags: ['order'],
    description: 'Get list of orders that were left by customers before completing the order.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'customer_id?': type('string'),
      'customer_email?': type('string'),
      'created_to?': type('string'),
      'created_from?': type('string'),
      'modified_to?': type('string'),
      'modified_from?': type('string'),
      'skip_empty_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': type('string'),
      'page_cursor?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
    }),
  )
  .output(ModelResponseOrderAbandonedListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
