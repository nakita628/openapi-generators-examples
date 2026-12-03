import { os } from '@orpc/server'
import {
  TestNotificationConfigurationRequestSchema,
  TestNotificationConfigurationResponseSchema,
} from '../components'

export const postTestNotificationConfiguration = os
  .route({
    method: 'POST',
    path: '/testNotificationConfiguration',
    tags: ['General'],
    summary: 'Test a notification configuration',
    description:
      'Tests an existing notification subscription configuration. For each event type specified, a test notification will be generated and sent to the URL configured in the subscription specified.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(TestNotificationConfigurationRequestSchema)
  .output(TestNotificationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
