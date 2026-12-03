import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.strictObject({
        enabled: v.pipe(
          v.boolean(),
          v.description('Enable or disable webhook notifications on the project'),
        ),
        topics: v.pipe(
          v.array(TopicsValueSchema),
          v.description('List of topics to send notifications for'),
        ),
        source_id: v.pipe(v.string(), v.description('The Hookdeck Source to send the webhook to')),
      }),
    ),
  )
  .output(ToggleWebhookNotificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
