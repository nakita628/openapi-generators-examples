import { os } from '@orpc/server'
import { FDXNotificationSchema } from '../components'

export const postFdxNotifications = os
  .route({
    method: 'POST',
    path: '/fdx/notifications',
    tags: ['plaid'],
    summary: 'Webhook receiver for fdx notifications',
    description: 'A generic webhook receiver endpoint for FDX Event Notifications',
  })
  .input(FDXNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
