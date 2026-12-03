import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { NotificationOverrideWithCursorSchema } from '../components'

const t = initTRPC.create()

export const notificationSettingsRouter = t.router({
  getNotificationSettingsOwnersOwnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          slackEnabled: Schema.Boolean,
          emailEnabled: Schema.Boolean,
          previewNotificationsEnabled: Schema.Boolean,
          notificationsToSend: Schema.suspend(
            () =>
              Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsOwnersOwnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          emailEnabled: Schema.optionalKey(Schema.Boolean),
          previewNotificationsEnabled: Schema.optionalKey(Schema.Boolean),
          notificationsToSend: Schema.optionalKey(Schema.Literals(['none', 'failure', 'all'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsOverrides: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
          serviceId: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationOverrideWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsOverridesServicesServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          previewNotificationsEnabled: Schema.suspend(
            () =>
              Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
          ),
          notificationsToSend: Schema.suspend(
            () =>
              Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsOverridesServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          previewNotificationsEnabled: Schema.optionalKey(
            Schema.Literals(['default', 'false', 'true']),
          ),
          notificationsToSend: Schema.optionalKey(
            Schema.Literals(['default', 'none', 'failure', 'all']),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
