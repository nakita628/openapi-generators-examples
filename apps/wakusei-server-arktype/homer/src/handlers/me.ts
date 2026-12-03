import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdResponseSchema,
  MessageResponseSchema,
  UserProfileResponseSchema,
  UserSettingListResponseSchema,
} from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Users'],
    summary: 'Current user profile',
    successDescription: 'Profile',
  })
  .output(UserProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeSettings = os
  .route({
    method: 'GET',
    path: '/me/settings',
    tags: ['Settings'],
    summary: 'All user settings',
    successDescription: 'Settings',
  })
  .output(UserSettingListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeSettingsCategory = os
  .route({
    method: 'PUT',
    path: '/me/settings/{category}',
    tags: ['Settings'],
    summary: 'Create/update settings by category',
    successDescription: 'Updated',
  })
  .input(type({ category: type('string'), param: type('string'), data: type({}) }))
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeSettingsCategory = os
  .route({
    method: 'DELETE',
    path: '/me/settings/{category}',
    tags: ['Settings'],
    summary: 'Delete settings by category',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ category: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeDashboardsReset = os
  .route({
    method: 'POST',
    path: '/me/dashboards/reset',
    tags: ['Dashboards'],
    summary: 'Reset user dashboards',
    successDescription: 'Reset',
  })
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
