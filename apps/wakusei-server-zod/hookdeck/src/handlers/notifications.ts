import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.strictObject({
      enabled: z
        .boolean()
        .meta({ description: 'Enable or disable webhook notifications on the project' })
        .exactOptional(),
      topics: z
        .array(TopicsValueSchema)
        .meta({ description: 'List of topics to send notifications for' })
        .exactOptional(),
      source_id: z
        .string()
        .meta({ description: 'The Hookdeck Source to send the webhook to' })
        .exactOptional(),
    }),
  )
  .output(ToggleWebhookNotificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
