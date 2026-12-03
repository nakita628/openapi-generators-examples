import { os } from '@orpc/server'
import { type } from 'arktype'

export const putWebhookUpdateJson = os
  .route({
    method: 'PUT',
    path: '/webhook.update.json',
    tags: ['webhook'],
    description: 'Update Webhooks parameters.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      'callback?': type('string'),
      'label?': type('string'),
      'fields?': type('string'),
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'updated?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
