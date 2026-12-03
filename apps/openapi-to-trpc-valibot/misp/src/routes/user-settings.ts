import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.array(v.partial(v.object({ UserSetting: UserSettingSchema }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSettings: t.procedure
    .input(
      v.partial(
        v.object({
          id: UserSettingIdSchema,
          setting: UserSettingNameSchema,
          user_id: UserIdSchema,
        }),
      ),
    )
    .output(v.array(v.partial(v.object({ UserSetting: UserSettingSchema }))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsViewUserSettingId: t.procedure
    .input(v.object({ userSettingId: UserSettingIdSchema }))
    .output(v.partial(v.object({ UserSetting: UserSettingSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSettingsSetSettingUserIdUserSettingName: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        userSettingName: UserSettingNameSchema,
        body: v.union([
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
    .output(v.partial(v.object({ UserSetting: UserSettingSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsGetSettingUserIdUserSettingName: t.procedure
    .input(v.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
    .output(v.partial(v.object({ UserSetting: UserSettingSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserSettingsDeleteUserSettingId: t.procedure
    .input(v.object({ userSettingId: UserSettingIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Setting deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/user_settings/delete/1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
