import { os } from '@orpc/server'
import { EmptyRequestSchema, GetNotificationConfigurationListResponseSchema } from '../components'

export const postGetNotificationConfigurationList = os
  .route({
    method: 'POST',
    path: '/getNotificationConfigurationList',
    tags: ['General'],
    summary: 'Get a list of notification subscription configurations',
    description:
      'Returns the details of the configurations of all of the notification subscriptions in the platform of the executing user.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(EmptyRequestSchema)
  .output(GetNotificationConfigurationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
