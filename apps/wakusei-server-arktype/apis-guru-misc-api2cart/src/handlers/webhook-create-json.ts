import { os } from '@orpc/server'
import { type } from 'arktype'

export const postWebhookCreateJson = os
  .route({
    method: 'POST',
    path: '/webhook.create.json',
    tags: ['webhook'],
    description: 'Create webhook on the store and subscribe to it.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      entity: type('string'),
      action: type('string'),
      'callback?': type('string'),
      'label?': type('string'),
      'fields?': type('string'),
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
