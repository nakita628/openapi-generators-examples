import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  GetTopicsResponseSchema,
  ListNotificationsResponseSchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  NotificationSettingsSchema,
  NotificationSeveritySchema,
  NotificationStatusSchema,
  OrderFieldSchema,
  UpdateNotificationsRequestSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Deprecated alias for `GET /notifications`.',
      deprecated: true,
      successDescription: 'A page of notifications for the current user.',
    })
    .input(
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderField?': OrderFieldSchema,
        'topic?': type('string'),
        'search?': type('string'),
        'read?': type("'true' | 'false'"),
        'saved?': type("'true' | 'false'"),
        'createdAfter?': type('string'),
        'minimumSeverity?': NotificationSeveritySchema,
      }),
    )
    .output(ListNotificationsResponseSchema),
  post: oc
    .route({
      method: 'POST',
      path: '/',
      description: 'Deprecated alias for `POST /notifications`.',
      deprecated: true,
      successDescription: 'The notifications that were created.',
    })
    .input(NotificationSendOptionsSchema)
    .output(type(NotificationSchema).array()),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      description: 'List notifications for the current user.',
      successDescription: 'A page of notifications for the current user.',
    })
    .input(
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderField?': OrderFieldSchema,
        'topic?': type('string'),
        'search?': type('string'),
        'read?': type("'true' | 'false'"),
        'saved?': type("'true' | 'false'"),
        'createdAfter?': type('string'),
        'minimumSeverity?': NotificationSeveritySchema,
      }),
    )
    .output(ListNotificationsResponseSchema),
  postNotifications: oc
    .route({
      method: 'POST',
      path: '/notifications',
      description: 'Send a notification to one or more recipients (service credentials required).',
      successDescription: 'The notifications that were created.',
    })
    .input(NotificationSendOptionsSchema)
    .output(type(NotificationSchema).array()),
  postUpdate: oc
    .route({
      method: 'POST',
      path: '/update',
      description: 'Deprecated alias for `POST /notifications/update`.',
      deprecated: true,
      successDescription: 'The notifications that were updated.',
    })
    .input(UpdateNotificationsRequestSchema)
    .output(type(NotificationSchema).array()),
  postNotificationsUpdate: oc
    .route({
      method: 'POST',
      path: '/notifications/update',
      description: 'Mark notifications as read/unread or saved/unsaved.',
      successDescription: 'The notifications that were updated.',
    })
    .input(UpdateNotificationsRequestSchema)
    .output(type(NotificationSchema).array()),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      description: 'Get the unread/read counts for the current user.',
      successDescription: "The current user's notification status.",
    })
    .output(NotificationStatusSchema),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      description: "Get the current user's notification settings, merged with defaults.",
      successDescription: 'Effective notification settings for the user.',
    })
    .output(NotificationSettingsSchema),
  postSettings: oc
    .route({
      method: 'POST',
      path: '/settings',
      description: "Update the current user's notification settings.",
      successDescription: 'Effective notification settings for the user.',
    })
    .input(NotificationSettingsSchema)
    .output(NotificationSettingsSchema),
  getTopics: oc
    .route({
      method: 'GET',
      path: '/topics',
      description: 'List notification topics that the user has received notifications on.',
      successDescription: 'The list of topics.',
    })
    .input(
      type({
        'search?': type('string'),
        'read?': type("'true' | 'false'"),
        'saved?': type("'true' | 'false'"),
        'createdAfter?': type('string'),
        'minimumSeverity?': NotificationSeveritySchema,
      }),
    )
    .output(GetTopicsResponseSchema),
  getId: oc
    .route({
      method: 'GET',
      path: '/{id}',
      description: 'Deprecated alias for `GET /notifications/{id}`.',
      deprecated: true,
      successDescription: 'The requested notification.',
    })
    .input(type({ id: type('string') }))
    .output(NotificationSchema),
  getNotificationsId: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}',
      description: 'Get a single notification by id for the current user.',
      successDescription: 'The requested notification.',
    })
    .input(type({ id: type('string') }))
    .output(NotificationSchema),
}
