import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      notification_setting_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
      search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(NotificationStatusQueryEnumSchema),
        ),
      ),
      filter: v.optional(v.string()),
      to: v.optional(v.string()),
      from: v.optional(v.string()),
    }),
  )
  .output(v.object({ data: v.array(NotificationSchema), meta: PaginatedMetaSchema }))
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
  .input(v.object({ notification_id: v.string() }))
  .output(v.object({ data: NotificationSchema, meta: MetaSchema }))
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
    v.object({
      notification_id: v.string(),
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(v.object({ data: v.array(NotificationLogSchema), meta: PaginatedMetaSchema }))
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
  .input(v.object({ notification_id: v.string() }))
  .output(v.object({ data: NotificationReplaySchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
