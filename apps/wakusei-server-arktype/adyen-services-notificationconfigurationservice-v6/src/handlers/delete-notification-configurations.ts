import { os } from '@orpc/server'
import { DeleteNotificationConfigurationRequestSchema, GenericResponseSchema } from '../components'

export const postDeleteNotificationConfigurations = os
  .route({
    method: 'POST',
    path: '/deleteNotificationConfigurations',
    tags: ['General'],
    summary: 'Delete a notification subscription configuration',
    description:
      'Deletes an existing notification subscription configuration. After the subscription is deleted, no further event notifications will be sent to the URL defined in the subscription.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DeleteNotificationConfigurationRequestSchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
