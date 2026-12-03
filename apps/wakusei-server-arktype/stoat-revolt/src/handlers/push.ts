import { os } from '@orpc/server'
import { WebPushSubscriptionSchema } from '../components'

export const postPushSubscribe = os
  .route({
    method: 'POST',
    path: '/push/subscribe',
    tags: ['Web Push'],
    summary: 'Push Subscribe',
    description:
      'Create a new Web Push subscription.\n\nIf an existing subscription exists on this session, it will be removed.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(WebPushSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPushUnsubscribe = os
  .route({
    method: 'POST',
    path: '/push/unsubscribe',
    tags: ['Web Push'],
    summary: 'Unsubscribe',
    description: 'Remove the Web Push subscription associated with the current session.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
