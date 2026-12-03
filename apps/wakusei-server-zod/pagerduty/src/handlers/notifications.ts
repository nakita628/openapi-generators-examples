import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationSchema, PaginationSchema } from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    tags: ['Notifications'],
    summary: 'List notifications',
    description:
      'List notifications for a given time range, optionally filtered by type (sms_notification, email_notification, phone_notification, or push_notification).\n\nA Notification is created when an Incident is triggered or escalated.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#notifications)\n\nScoped OAuth requires: `users:notifications.read`\n',
    successDescription: 'A paginated array of notifications.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      time_zone: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }),
      until: z.iso.datetime({ offset: true }),
      filter: z
        .enum(['sms_notification', 'email_notification', 'phone_notification', 'push_notification'])
        .exactOptional(),
      'include[]': z.literal('users').exactOptional(),
    }),
  )
  .output(
    z.intersection(PaginationSchema, z.object({ notifications: z.array(NotificationSchema) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
