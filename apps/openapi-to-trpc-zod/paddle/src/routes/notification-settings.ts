import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventTypeNameSchema,
  MetaSchema,
  NotificationSettingCreateSchema,
  NotificationSettingSchema,
  NotificationSettingTrafficSourceSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const notificationSettingsRouter = t.router({
  getNotificationSettings: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(200).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        active: z.boolean().exactOptional(),
        traffic_source: NotificationSettingTrafficSourceSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(NotificationSettingSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationSettings: t.procedure
    .input(NotificationSettingCreateSchema)
    .output(z.object({ data: NotificationSettingSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsNotificationSettingId: t.procedure
    .input(z.object({ notification_setting_id: z.string() }))
    .output(z.object({ data: NotificationSettingSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationSettingsNotificationSettingId: t.procedure
    .input(z.object({ notification_setting_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsNotificationSettingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
