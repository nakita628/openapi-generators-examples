import { os } from '@orpc/server'
import { AppPkgNotificationSchema } from '../components'

export const postUserDefinedNotification = os
  .route({
    method: 'POST',
    path: '/user_defined_notification',
    tags: ['app-pkgm-notifications'],
    summary: 'Registers a notification endpoint to notify application package operations',
    description: 'Registers a notification endpoint to notify application package operations',
    successStatus: 204,
  })
  .input(AppPkgNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
