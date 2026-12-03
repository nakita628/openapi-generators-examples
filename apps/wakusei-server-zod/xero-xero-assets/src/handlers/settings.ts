import { os } from '@orpc/server'
import { SettingSchema } from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/Settings',
    tags: ['Asset'],
    summary: 'searches fixed asset settings',
    description:
      'By passing in the appropriate options, you can search for available fixed asset types in the system',
    successDescription: 'search results matching criteria',
  })
  .output(SettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
