import { os } from '@orpc/server'
import {
  GetNotificationConfigurationRequestSchema,
  GetNotificationConfigurationResponseSchema,
} from '../components'

export const postGetNotificationConfiguration = os
  .route({
    method: 'POST',
    path: '/getNotificationConfiguration',
    tags: ['General'],
    summary: 'Get a notification subscription configuration',
    description: 'Returns the details of the configuration of a notification subscription.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(GetNotificationConfigurationRequestSchema)
  .output(GetNotificationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
