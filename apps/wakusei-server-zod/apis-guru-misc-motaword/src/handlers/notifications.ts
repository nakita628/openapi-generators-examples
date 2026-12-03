import { os } from '@orpc/server'
import { NotificationSubscriptionSchema, OperationStatusSchema } from '../components'

export const postNotificationsSubscribe = os
  .route({
    method: 'POST',
    path: '/notifications/subscribe',
    tags: ['User'],
    summary: 'Subscribe to push notifications',
    description: 'Subscribe to push notifications to receive project and platform notifications.',
    successDescription: 'Saved notification subscription information',
  })
  .input(NotificationSubscriptionSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsUnsubscribe = os
  .route({
    method: 'POST',
    path: '/notifications/unsubscribe',
    tags: ['User'],
    successDescription: 'Deleted notification subscription information',
  })
  .input(NotificationSubscriptionSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
