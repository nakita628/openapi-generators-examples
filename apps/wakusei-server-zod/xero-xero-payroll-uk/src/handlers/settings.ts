import { os } from '@orpc/server'
import { SettingsSchema, TrackingCategoriesSchema } from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/Settings',
    tags: ['PayrollUk'],
    summary: 'Retrieves payroll settings',
    successDescription: 'search results matching criteria',
  })
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsTrackingCategories = os
  .route({
    method: 'GET',
    path: '/Settings/trackingCategories',
    tags: ['PayrollUk'],
    summary: 'Retrieves tracking categories',
    successDescription: 'search results matching criteria',
  })
  .output(TrackingCategoriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
