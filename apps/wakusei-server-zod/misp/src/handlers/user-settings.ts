import { os } from '@orpc/server'
import * as z from 'zod'
import {
  UserIdSchema,
  UserSettingIdSchema,
  UserSettingNameSchema,
  UserSettingSchema,
} from '../components'

export const getUserSettings = os
  .route({
    method: 'GET',
    path: '/user_settings',
    tags: ['UserSettings'],
    summary: 'Get user settings',
    successDescription: 'Get user settings response',
  })
  .output(z.array(z.object({ UserSetting: UserSettingSchema.exactOptional() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSettings = os
  .route({
    method: 'POST',
    path: '/user_settings',
    tags: ['UserSettings'],
    summary: 'Search user settings',
    successDescription: 'Get user settings response',
  })
  .input(
    z.object({
      id: UserSettingIdSchema.exactOptional(),
      setting: UserSettingNameSchema.exactOptional(),
      user_id: UserIdSchema.exactOptional(),
    }),
  )
  .output(z.array(z.object({ UserSetting: UserSettingSchema.exactOptional() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSettingsViewUserSettingId = os
  .route({
    method: 'GET',
    path: '/user_settings/view/{userSettingId}',
    tags: ['UserSettings'],
    summary: 'Get user setting by id',
    successDescription: 'Get user setting response',
  })
  .input(z.object({ userSettingId: UserSettingIdSchema }))
  .output(z.object({ UserSetting: UserSettingSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSettingsSetSettingUserIdUserSettingName = os
  .route({
    method: 'POST',
    path: '/user_settings/setSetting/{userId}/{userSettingName}',
    tags: ['UserSettings'],
    summary: 'Set user setting',
    successDescription: 'Get user setting response',
  })
  .input(z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
  .output(z.object({ UserSetting: UserSettingSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSettingsGetSettingUserIdUserSettingName = os
  .route({
    method: 'GET',
    path: '/user_settings/getSetting/{userId}/{userSettingName}',
    tags: ['UserSettings'],
    summary: 'Get user setting by id',
    successDescription: 'Get user setting response',
  })
  .input(z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
  .output(z.object({ UserSetting: UserSettingSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserSettingsDeleteUserSettingId = os
  .route({
    method: 'DELETE',
    path: '/user_settings/delete/{userSettingId}',
    tags: ['UserSettings'],
    summary: 'Delete user setting by id',
    successDescription: 'Delete user setting response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
