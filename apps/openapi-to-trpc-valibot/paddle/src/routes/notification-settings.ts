import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 200),
        order_by: v.optional(v.string(), 'id[DESC]'),
        active: v.optional(v.boolean()),
        traffic_source: v.optional(NotificationSettingTrafficSourceSchema),
      }),
    )
    .output(v.object({ data: v.array(NotificationSettingSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationSettings: t.procedure
    .input(NotificationSettingCreateSchema)
    .output(v.object({ data: NotificationSettingSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsNotificationSettingId: t.procedure
    .input(v.object({ notification_setting_id: v.string() }))
    .output(v.object({ data: NotificationSettingSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationSettingsNotificationSettingId: t.procedure
    .input(v.object({ notification_setting_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsNotificationSettingId: t.procedure
    .input(
      v.object({
        notification_setting_id: v.string(),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'Short description for this notification destination. Shown in the Paddle Dashboard.',
            ),
          ),
        ),
        destination: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('Webhook endpoint URL or email address.'),
          ),
        ),
        active: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether Paddle should try to deliver events to this notification destination.',
          ),
        ),
        api_version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
            ),
          ),
        ),
        include_sensitive_fields: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether potentially sensitive fields should be sent to this notification destination.',
          ),
        ),
        subscribed_events: v.optional(
          v.pipe(
            v.array(EventTypeNameSchema),
            v.description(
              'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
            ),
          ),
        ),
        traffic_source: v.optional(
          v.pipe(
            NotificationSettingTrafficSourceSchema,
            v.description(
              'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ data: NotificationSettingSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
