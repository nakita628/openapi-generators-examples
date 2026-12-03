import { os } from '@orpc/server'
import { type } from 'arktype'
import { A2CDateTimeSchema } from '../components'

export const getAccountFailedWebhooksJson = os
  .route({
    method: 'GET',
    path: '/account.failed_webhooks.json',
    tags: ['account'],
    description: 'List webhooks that was not delivered to the callback.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ids?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({
        'all_failed_webhook?': 'string',
        'webhook?': type(
          type({
            'entity_id?': 'string',
            'time?': A2CDateTimeSchema,
            'webhook_id?': 'number.integer',
          }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
