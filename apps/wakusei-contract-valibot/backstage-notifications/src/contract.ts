import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        orderField: v.optional(OrderFieldSchema),
        topic: v.optional(v.string()),
        search: v.optional(v.string()),
        read: v.optional(v.picklist(['true', 'false'])),
        saved: v.optional(v.picklist(['true', 'false'])),
        createdAfter: v.optional(v.string()),
        minimumSeverity: v.optional(NotificationSeveritySchema),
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
    .output(v.array(NotificationSchema)),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      description: 'List notifications for the current user.',
      successDescription: 'A page of notifications for the current user.',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        orderField: v.optional(OrderFieldSchema),
        topic: v.optional(v.string()),
        search: v.optional(v.string()),
        read: v.optional(v.picklist(['true', 'false'])),
        saved: v.optional(v.picklist(['true', 'false'])),
        createdAfter: v.optional(v.string()),
        minimumSeverity: v.optional(NotificationSeveritySchema),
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
    .output(v.array(NotificationSchema)),
  postUpdate: oc
    .route({
      method: 'POST',
      path: '/update',
      description: 'Deprecated alias for `POST /notifications/update`.',
      deprecated: true,
      successDescription: 'The notifications that were updated.',
    })
    .input(UpdateNotificationsRequestSchema)
    .output(v.array(NotificationSchema)),
  postNotificationsUpdate: oc
    .route({
      method: 'POST',
      path: '/notifications/update',
      description: 'Mark notifications as read/unread or saved/unsaved.',
      successDescription: 'The notifications that were updated.',
    })
    .input(UpdateNotificationsRequestSchema)
    .output(v.array(NotificationSchema)),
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
      v.object({
        search: v.optional(v.string()),
        read: v.optional(v.picklist(['true', 'false'])),
        saved: v.optional(v.picklist(['true', 'false'])),
        createdAfter: v.optional(v.string()),
        minimumSeverity: v.optional(NotificationSeveritySchema),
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
    .input(v.object({ id: v.string() }))
    .output(NotificationSchema),
  getNotificationsId: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}',
      description: 'Get a single notification by id for the current user.',
      successDescription: 'The requested notification.',
    })
    .input(v.object({ id: v.string() }))
    .output(NotificationSchema),
}
