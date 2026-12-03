import { os } from '@orpc/server'
import {
  GetNotificationConfigurationResponseSchema,
  UpdateNotificationConfigurationRequestSchema,
} from '../components'

export const postUpdateNotificationConfiguration = os
  .route({
    method: 'POST',
    path: '/updateNotificationConfiguration',
    tags: ['General'],
    summary: 'Update a notification subscription configuration',
    description:
      'Updates an existing notification subscription configuration. If you are updating the event types, you must provide all event types, otherwise the previous event type configuration will be overwritten.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(UpdateNotificationConfigurationRequestSchema)
  .output(GetNotificationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
