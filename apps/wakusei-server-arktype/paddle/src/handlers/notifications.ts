import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'notification_setting_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'order_by?': type('string'),
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NotificationStatusQueryEnumSchema).array(),
        ),
      ),
      'filter?': type('string'),
      'to?': type('string'),
      'from?': type('string'),
    }),
  )
  .output(type({ data: type(NotificationSchema).array(), meta: PaginatedMetaSchema }))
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
  .input(type({ notification_id: type('string') }))
  .output(type({ data: NotificationSchema, meta: MetaSchema }))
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
    type({
      notification_id: type('string'),
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    }),
  )
  .output(type({ data: type(NotificationLogSchema).array(), meta: PaginatedMetaSchema }))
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
  .input(type({ notification_id: type('string') }))
  .output(type({ data: NotificationReplaySchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
