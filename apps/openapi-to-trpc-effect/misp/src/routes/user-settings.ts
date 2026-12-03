import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DashboardAccessUserSettingSchema,
  DashboardUserSettingSchema,
  DefaultRestSearchParametersUserSettingSchema,
  EventIndexHideColumnsUserSettingSchema,
  HomepageUserSettingSchema,
  PublishAlertFilterUserSettingSchema,
  TagNumericalValueOverrideUserSettingSchema,
  UserIdSchema,
  UserSettingIdSchema,
  UserSettingNameSchema,
  UserSettingSchema,
} from '../components'

const t = initTRPC.create()

export const userSettingsRouter = t.router({
  getUserSettings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(UserSettingIdSchema),
          setting: Schema.optionalKey(UserSettingNameSchema),
          user_id: Schema.optionalKey(UserIdSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) })),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsViewUserSettingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userSettingId: UserSettingIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSettingsSetSettingUserIdUserSettingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          userSettingName: UserSettingNameSchema,
          body: Schema.Union([
            DashboardUserSettingSchema,
            PublishAlertFilterUserSettingSchema,
            DashboardAccessUserSettingSchema,
            HomepageUserSettingSchema,
            DefaultRestSearchParametersUserSettingSchema,
            TagNumericalValueOverrideUserSettingSchema,
            EventIndexHideColumnsUserSettingSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsGetSettingUserIdUserSettingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ UserSetting: Schema.optionalKey(UserSettingSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserSettingsDeleteUserSettingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userSettingId: UserSettingIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Setting deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Setting deleted.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/user_settings/delete/1234'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
