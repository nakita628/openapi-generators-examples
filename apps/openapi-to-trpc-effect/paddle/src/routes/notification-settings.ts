import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          active: Schema.optionalKey(Schema.Boolean),
          traffic_source: Schema.optionalKey(NotificationSettingTrafficSourceSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(NotificationSettingSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationSettings: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationSettingCreateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: NotificationSettingSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsNotificationSettingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: NotificationSettingSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationSettingsNotificationSettingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsNotificationSettingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notification_setting_id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'Short description for this notification destination. Shown in the Paddle Dashboard.',
            }),
          ),
          destination: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Webhook endpoint URL or email address.' }),
          ),
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Whether Paddle should try to deliver events to this notification destination.',
          }),
          api_version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
            }),
          ),
          include_sensitive_fields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether potentially sensitive fields should be sent to this notification destination.',
          }),
          subscribed_events: Schema.optionalKey(
            Schema.Array(EventTypeNameSchema).annotate({
              description:
                'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
            }),
          ),
          traffic_source: Schema.optionalKey(
            NotificationSettingTrafficSourceSchema.annotate({
              description:
                'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: NotificationSettingSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
