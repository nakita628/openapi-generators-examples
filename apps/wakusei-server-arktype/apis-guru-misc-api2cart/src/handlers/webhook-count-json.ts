import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWebhookCountJson = os
  .route({
    method: 'GET',
    path: '/webhook.count.json',
    tags: ['webhook'],
    description: 'Count registered webhooks on the store.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'entity?': type('string'),
      'action?': type('string'),
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'webhook_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
