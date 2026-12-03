import { os } from '@orpc/server'
import { NotificationsOutputBodySchema } from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    tags: ['notifications'],
    summary: 'Get notifications',
    successDescription: 'Notifications retrieved successfully.',
  })
  .output(NotificationsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
