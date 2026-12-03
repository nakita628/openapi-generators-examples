import { os } from '@orpc/server'
import * as z from 'zod'

export const postNotificationsUpdateAll = os
  .route({
    method: 'POST',
    path: '/notifications.update_all',
    tags: ['Notifications'],
    summary: 'Update all notifications',
    description:
      "Update all of the authenticated user's notifications at once, for example to mark them all as viewed or archived.",
  })
  .input(
    z.object({
      viewedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
        })
        .exactOptional(),
      archivedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The date and time to archive notifications, or `null` to unarchive them.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
