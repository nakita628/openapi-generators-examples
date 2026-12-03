import { os } from '@orpc/server'
import { NotificationSettingsSchema } from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/settings',
    description: "Get the current user's notification settings, merged with defaults.",
    successDescription: 'Effective notification settings for the user.',
  })
  .output(NotificationSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettings = os
  .route({
    method: 'POST',
    path: '/settings',
    description: "Update the current user's notification settings.",
    successDescription: 'Effective notification settings for the user.',
  })
  .input(NotificationSettingsSchema)
  .output(NotificationSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
