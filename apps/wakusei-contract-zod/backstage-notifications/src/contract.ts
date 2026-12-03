import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        orderField: OrderFieldSchema.exactOptional(),
        topic: z.string().exactOptional(),
        search: z.string().exactOptional(),
        read: z.enum(['true', 'false']).exactOptional(),
        saved: z.enum(['true', 'false']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        minimumSeverity: NotificationSeveritySchema.exactOptional(),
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
    .output(z.array(NotificationSchema)),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      description: 'List notifications for the current user.',
      successDescription: 'A page of notifications for the current user.',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        orderField: OrderFieldSchema.exactOptional(),
        topic: z.string().exactOptional(),
        search: z.string().exactOptional(),
        read: z.enum(['true', 'false']).exactOptional(),
        saved: z.enum(['true', 'false']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        minimumSeverity: NotificationSeveritySchema.exactOptional(),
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
    .output(z.array(NotificationSchema)),
  postUpdate: oc
    .route({
      method: 'POST',
      path: '/update',
      description: 'Deprecated alias for `POST /notifications/update`.',
      deprecated: true,
      successDescription: 'The notifications that were updated.',
    })
    .input(UpdateNotificationsRequestSchema)
    .output(z.array(NotificationSchema)),
  postNotificationsUpdate: oc
    .route({
      method: 'POST',
      path: '/notifications/update',
      description: 'Mark notifications as read/unread or saved/unsaved.',
      successDescription: 'The notifications that were updated.',
    })
    .input(UpdateNotificationsRequestSchema)
    .output(z.array(NotificationSchema)),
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
      z.object({
        search: z.string().exactOptional(),
        read: z.enum(['true', 'false']).exactOptional(),
        saved: z.enum(['true', 'false']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        minimumSeverity: NotificationSeveritySchema.exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(NotificationSchema),
  getNotificationsId: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}',
      description: 'Get a single notification by id for the current user.',
      successDescription: 'The requested notification.',
    })
    .input(z.object({ id: z.string() }))
    .output(NotificationSchema),
}
