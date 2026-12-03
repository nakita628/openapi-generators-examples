import { os } from '@orpc/server'
import { NotificationPostRequestSchema, NotificationResponseSchema } from '../components'

export const postNotifications = os
  .route({
    method: 'POST',
    path: '/notifications',
    tags: ['notification'],
    summary: 'Receive notifications from external partners.',
    description:
      "Used by third-party partners to send notifications to Pinterest. These notifications could be specific for your use-case or generic notification that are accepted by Pinterests' systems. This API is gated and you need to request access to this feature.",
    successDescription: 'The request has succeeded.',
  })
  .input(NotificationPostRequestSchema)
  .output(NotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
