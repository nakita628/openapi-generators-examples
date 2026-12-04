import { os } from '@orpc/server'
import { SettingsSchema } from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/settings',
    tags: ['Settings'],
    summary: 'Get Subscriptions Settings',
    description: 'Lists the current Subscriptions settings in your store.',
  })
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettings = os
  .route({
    method: 'POST',
    path: '/settings',
    tags: ['Settings'],
    summary: 'Edit Subscriptions settings',
    description: 'Edits Subscriptions settings in your store.',
  })
  .input(SettingsSchema)
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
