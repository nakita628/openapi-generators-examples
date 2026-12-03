import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventTypeNameSchema,
  MetaSchema,
  NotificationSettingCreateSchema,
  NotificationSettingSchema,
  NotificationSettingTrafficSourceSchema,
  PaginatedMetaSchema,
} from '../components'

export const getNotificationSettings = os
  .route({
    method: 'GET',
    path: '/notification-settings',
    tags: ['Notification settings'],
    summary: 'List notification settings',
    description: 'Returns a paginated list of notification settings (notification destinations).',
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
        .default(200)
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      active: z.stringbool().exactOptional(),
      traffic_source: NotificationSettingTrafficSourceSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(NotificationSettingSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationSettings = os
  .route({
    method: 'POST',
    path: '/notification-settings',
    tags: ['Notification settings'],
    summary: 'Create a notification setting',
    description:
      "Creates a new notification setting (notification destination).\n\nPass an array of event type names to `subscribed_events` to say which events you'd like to subscribe to. Paddle responds with the full event type object for each event type.\n\nIf successful, your response includes a copy of the new notification setting entity. Use the returned `endpoint_secret_key` for webhook signature verification.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(NotificationSettingCreateSchema)
  .output(z.object({ data: NotificationSettingSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationSettingsNotificationSettingId = os
  .route({
    method: 'GET',
    path: '/notification-settings/{notification_setting_id}',
    tags: ['Notification settings'],
    summary: 'Get a notification setting',
    description: 'Returns a notification setting (notification destination) using its ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ notification_setting_id: z.string() }))
  .output(z.object({ data: NotificationSettingSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationSettingsNotificationSettingId = os
  .route({
    method: 'DELETE',
    path: '/notification-settings/{notification_setting_id}',
    tags: ['Notification settings'],
    summary: 'Delete a notification setting',
    description:
      "Deletes a notification setting (notification destination) using its ID.\n\nWhen you delete a notification setting, it's permanently removed from your account. Paddle stops sending events to your destination, and you'll lose access to all the logs for this notification setting.\n\nThere's no way to recover a deleted notification setting. Deactivate a notification setting using the update notification setting operation if you'll need access to the logs or want to reactivate later on.",
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(z.object({ notification_setting_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationSettingsNotificationSettingId = os
  .route({
    method: 'PATCH',
    path: '/notification-settings/{notification_setting_id}',
    tags: ['Notification settings'],
    summary: 'Update a notification setting',
    description:
      "Updates a notification setting (notification destination) using its ID.\n\nWhen updating subscribed events, send the complete list of event types that you'd like to subscribe to — including existing event types. If you omit event types, they're removed from the notification setting.\n\nYou only need to pass an event type name. Paddle responds with the full event type object for each event type.\n\nIf successful, your response includes a copy of the updated notification setting entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      notification_setting_id: z.string(),
      description: z
        .string()
        .min(1)
        .max(256)
        .meta({
          description:
            'Short description for this notification destination. Shown in the Paddle Dashboard.',
        })
        .exactOptional(),
      destination: z
        .string()
        .min(1)
        .max(2048)
        .meta({ description: 'Webhook endpoint URL or email address.' })
        .exactOptional(),
      active: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Whether Paddle should try to deliver events to this notification destination.',
        })
        .exactOptional(),
      api_version: z
        .int()
        .min(1)
        .meta({
          description:
            "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
        })
        .exactOptional(),
      include_sensitive_fields: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether potentially sensitive fields should be sent to this notification destination.',
        })
        .exactOptional(),
      subscribed_events: z
        .array(EventTypeNameSchema)
        .meta({
          description:
            'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
        })
        .exactOptional(),
      traffic_source: NotificationSettingTrafficSourceSchema.meta({
        description:
          'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
      }).exactOptional(),
    }),
  )
  .output(z.object({ data: NotificationSettingSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
