import { os } from '@orpc/server'

export const postEventNotifications = os
  .route({
    method: 'POST',
    path: '/event-notifications',
    tags: ['Event Notification'],
    summary: 'Send an event notification',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
