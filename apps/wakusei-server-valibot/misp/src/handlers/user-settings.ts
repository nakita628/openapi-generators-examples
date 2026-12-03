import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(v.partial(v.object({ UserSetting: UserSettingSchema }))))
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
    v.partial(
      v.object({ id: UserSettingIdSchema, setting: UserSettingNameSchema, user_id: UserIdSchema }),
    ),
  )
  .output(v.array(v.partial(v.object({ UserSetting: UserSettingSchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSettingsViewUserSettingId = os
  .route({
    method: 'GET',
    path: '/user_settings/view/{userSettingId}',
    tags: ['UserSettings'],
    summary: 'Get user setting by id',
    successDescription: 'Get user setting response',
  })
  .input(v.object({ userSettingId: UserSettingIdSchema }))
  .output(v.partial(v.object({ UserSetting: UserSettingSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSettingsSetSettingUserIdUserSettingName = os
  .route({
    method: 'POST',
    path: '/user_settings/setSetting/{userId}/{userSettingName}',
    tags: ['UserSettings'],
    summary: 'Set user setting',
    successDescription: 'Get user setting response',
  })
  .input(v.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
  .output(v.partial(v.object({ UserSetting: UserSettingSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSettingsGetSettingUserIdUserSettingName = os
  .route({
    method: 'GET',
    path: '/user_settings/getSetting/{userId}/{userSettingName}',
    tags: ['UserSettings'],
    summary: 'Get user setting by id',
    successDescription: 'Get user setting response',
  })
  .input(v.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
  .output(v.partial(v.object({ UserSetting: UserSettingSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserSettingsDeleteUserSettingId = os
  .route({
    method: 'DELETE',
    path: '/user_settings/delete/{userSettingId}',
    tags: ['UserSettings'],
    summary: 'Delete user setting by id',
    successDescription: 'Delete user setting response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
