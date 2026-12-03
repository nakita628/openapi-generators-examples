import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(type({ 'UserSetting?': UserSettingSchema })).array())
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
    type({
      'id?': UserSettingIdSchema,
      'setting?': UserSettingNameSchema,
      'user_id?': UserIdSchema,
    }),
  )
  .output(type(type({ 'UserSetting?': UserSettingSchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSettingsViewUserSettingId = os
  .route({
    method: 'GET',
    path: '/user_settings/view/{userSettingId}',
    tags: ['UserSettings'],
    summary: 'Get user setting by id',
    successDescription: 'Get user setting response',
  })
  .input(type({ userSettingId: UserSettingIdSchema }))
  .output(type({ 'UserSetting?': UserSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSettingsSetSettingUserIdUserSettingName = os
  .route({
    method: 'POST',
    path: '/user_settings/setSetting/{userId}/{userSettingName}',
    tags: ['UserSettings'],
    summary: 'Set user setting',
    successDescription: 'Get user setting response',
  })
  .input(type({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
  .output(type({ 'UserSetting?': UserSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSettingsGetSettingUserIdUserSettingName = os
  .route({
    method: 'GET',
    path: '/user_settings/getSetting/{userId}/{userSettingName}',
    tags: ['UserSettings'],
    summary: 'Get user setting by id',
    successDescription: 'Get user setting response',
  })
  .input(type({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
  .output(type({ 'UserSetting?': UserSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserSettingsDeleteUserSettingId = os
  .route({
    method: 'DELETE',
    path: '/user_settings/delete/{userSettingId}',
    tags: ['UserSettings'],
    summary: 'Delete user setting by id',
    successDescription: 'Delete user setting response',
  })
  .input(type({ userSettingId: UserSettingIdSchema }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
