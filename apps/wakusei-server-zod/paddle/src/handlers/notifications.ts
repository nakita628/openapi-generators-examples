import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MetaSchema,
  NotificationLogSchema,
  NotificationReplaySchema,
  NotificationSchema,
  NotificationStatusQueryEnumSchema,
  PaginatedMetaSchema,
} from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    tags: ['Notifications'],
    summary: 'List notifications',
    description:
      "Returns a paginated list of notifications created in the last 90 days. Use the query parameters to page through results.\n\nNotifications older than 90 days aren't retained.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      notification_setting_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      search: z.string().max(100).exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NotificationStatusQueryEnumSchema),
          ),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      to: z.string().exactOptional(),
      from: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(NotificationSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsNotificationId = os
  .route({
    method: 'GET',
    path: '/notifications/{notification_id}',
    tags: ['Notifications'],
    summary: 'Get a notification',
    description:
      "Returns a notification using its ID.\n\nNotifications older than 90 days aren't retained. If you try to get a notification that's no longer retained, Paddle returns an error.",
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ notification_id: z.string() }))
  .output(z.object({ data: NotificationSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsNotificationIdLogs = os
  .route({
    method: 'GET',
    path: '/notifications/{notification_id}/logs',
    tags: ['Notification logs'],
    summary: 'List logs for a notification',
    description:
      "Returns a paginated list of notification logs for a notification. A log includes information about delivery attempts, including failures.\n\nNotifications older than 90 days aren't retained. If you try to list logs for a notification that's no longer retained, Paddle returns an error.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      notification_id: z.string(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(NotificationLogSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsNotificationIdReplay = os
  .route({
    method: 'POST',
    path: '/notifications/{notification_id}/replay',
    tags: ['Notifications'],
    summary: 'Replay a notification',
    description:
      "Attempts to resend a `delivered` or `failed` notification using its ID.\n\nPaddle creates a new notification entity for the replay, related to the same `event_id`. Your response includes the new `notification_id` of the created notification.\n\nNotifications older than 90 days aren't retained. If you try to replay a notification that's no longer retained, Paddle returns an error.\n\nOnly notifications with the `origin` of `event` can be replayed. You can't replay a notification created for a replay.",
    successStatus: 202,
    successDescription:
      'The request has been accepted for processing, but processing has not yet completed.',
  })
  .input(z.object({ notification_id: z.string() }))
  .output(z.object({ data: NotificationReplaySchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
