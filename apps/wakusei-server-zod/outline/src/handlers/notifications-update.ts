import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationSchema, PolicySchema } from '../components'

export const postNotificationsUpdate = os
  .route({
    method: 'POST',
    path: '/notifications.update',
    tags: ['Notifications'],
    summary: 'Update a notification',
    description:
      'Update a single notification, for example to mark it as viewed or archived by setting the relevant timestamp.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the notification.' }),
      viewedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time the notification was viewed, or `null` to mark it unviewed.',
        })
        .exactOptional(),
      archivedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time the notification was archived, or `null` to unarchive it.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: NotificationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
