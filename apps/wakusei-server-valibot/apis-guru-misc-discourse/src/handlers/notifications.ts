import { os } from '@orpc/server'
import * as v from 'valibot'

export const putNotificationsMarkReadJson = os
  .route({
    method: 'PUT',
    path: '/notifications/mark-read.json',
    tags: ['Notifications'],
    summary: 'Mark notifications as read',
    successDescription: 'notifications marked read',
  })
  .input(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('(optional) Leave off to mark all notifications as\nread'),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ success: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
