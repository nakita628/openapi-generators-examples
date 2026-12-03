import { os } from '@orpc/server'
import { type } from 'arktype'

export const putNotificationsMarkReadJson = os
  .route({
    method: 'PUT',
    path: '/notifications/mark-read.json',
    tags: ['Notifications'],
    summary: 'Mark notifications as read',
    successDescription: 'notifications marked read',
  })
  .input(
    type({
      'id?': type('number.integer').describe(
        '(optional) Leave off to mark all notifications as\nread',
      ),
    }),
  )
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
