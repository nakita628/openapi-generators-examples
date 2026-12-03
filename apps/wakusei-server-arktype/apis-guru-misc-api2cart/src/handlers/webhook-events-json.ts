import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWebhookEventsJson = os
  .route({
    method: 'GET',
    path: '/webhook.events.json',
    tags: ['webhook'],
    description: 'List all Webhooks that are available on this store.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({
        'events?': type(
          type({ 'action?': 'string', 'entity?': 'string', 'webhook_name?': 'string' }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
