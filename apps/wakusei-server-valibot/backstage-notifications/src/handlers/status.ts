import { os } from '@orpc/server'
import { NotificationStatusSchema } from '../components'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    description: 'Get the unread/read counts for the current user.',
    successDescription: "The current user's notification status.",
  })
  .output(NotificationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
