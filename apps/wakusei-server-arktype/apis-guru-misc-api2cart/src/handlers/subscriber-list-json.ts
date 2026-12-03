import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscriberSchema } from '../components'

export const getSubscriberListJson = os
  .route({
    method: 'GET',
    path: '/subscriber.list.json',
    tags: ['subscriber'],
    description: 'Get subscribers list',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': type('string'),
      'email?': type('string'),
      'params?': type('string'),
      'exclude?': type('string'),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'page_cursor?': type('string'),
      'response_fields?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({
        'subscribers?': type(SubscriberSchema).array(),
        'total_count?': 'number.integer',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
