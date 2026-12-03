import { os } from '@orpc/server'
import { SettingsSchema, TrackingCategoriesSchema } from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/Settings',
    tags: ['PayrollNz'],
    summary: 'Retrieves settings',
    successDescription: 'search results matching criteria',
  })
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsTrackingCategories = os
  .route({
    method: 'GET',
    path: '/Settings/TrackingCategories',
    tags: ['PayrollNz'],
    summary: 'Retrieves tracking categories',
    successDescription: 'search results matching criteria',
  })
  .output(TrackingCategoriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
