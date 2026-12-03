import { os } from '@orpc/server'
import { type } from 'arktype'
import { WebhookSchema } from '../components'

export const getWebhookListJson = os
  .route({
    method: 'GET',
    path: '/webhook.list.json',
    tags: ['webhook'],
    description: 'List registered webhook on the store.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'params?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'entity?': type('string'),
      'action?': type('string'),
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'webhook?': type(WebhookSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
