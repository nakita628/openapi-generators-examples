import { os } from '@orpc/server'
import * as z from 'zod'

export const putNotificationsMarkReadJson = os
  .route({
    method: 'PUT',
    path: '/notifications/mark-read.json',
    tags: ['Notifications'],
    summary: 'Mark notifications as read',
    successDescription: 'notifications marked read',
  })
  .input(
    z.object({
      id: z
        .int()
        .meta({ description: '(optional) Leave off to mark all notifications as\nread' })
        .exactOptional(),
    }),
  )
  .output(z.object({ success: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
