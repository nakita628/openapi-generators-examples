import { os } from '@orpc/server'
import { type } from 'arktype'
import { ToggleWebhookNotificationsSchema, TopicsValueSchema } from '../components'

export const putNotificationsWebhooks = os
  .route({
    method: 'PUT',
    path: '/notifications/webhooks',
    tags: ['Notifications'],
    summary: 'Toggle webhook notifications for the project',
    successDescription: 'Toggle operation status response',
  })
  .input(
    type({
      'enabled?': type('boolean').describe(
        'Enable or disable webhook notifications on the project',
      ),
      'topics?': type(TopicsValueSchema)
        .array()
        .describe('List of topics to send notifications for'),
      'source_id?': type('string').describe('The Hookdeck Source to send the webhook to'),
      '+': 'reject',
    }),
  )
  .output(ToggleWebhookNotificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
