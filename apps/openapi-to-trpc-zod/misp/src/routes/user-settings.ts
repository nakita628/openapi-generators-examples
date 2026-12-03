import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.array(z.object({ UserSetting: UserSettingSchema.exactOptional() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSettings: t.procedure
    .input(
      z.object({
        id: UserSettingIdSchema.exactOptional(),
        setting: UserSettingNameSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
      }),
    )
    .output(z.array(z.object({ UserSetting: UserSettingSchema.exactOptional() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsViewUserSettingId: t.procedure
    .input(z.object({ userSettingId: UserSettingIdSchema }))
    .output(z.object({ UserSetting: UserSettingSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSettingsSetSettingUserIdUserSettingName: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        userSettingName: UserSettingNameSchema,
        body: z.union([
          DashboardUserSettingSchema,
          PublishAlertFilterUserSettingSchema,
          DashboardAccessUserSettingSchema,
          HomepageUserSettingSchema,
          DefaultRestSearchParametersUserSettingSchema,
          TagNumericalValueOverrideUserSettingSchema,
          EventIndexHideColumnsUserSettingSchema,
        ]),
      }),
    )
    .output(z.object({ UserSetting: UserSettingSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsGetSettingUserIdUserSettingName: t.procedure
    .input(z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
    .output(z.object({ UserSetting: UserSettingSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserSettingsDeleteUserSettingId: t.procedure
    .input(z.object({ userSettingId: UserSettingIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Setting deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Setting deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/user_settings/delete/1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
