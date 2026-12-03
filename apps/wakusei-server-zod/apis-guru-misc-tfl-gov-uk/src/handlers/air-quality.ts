import { os } from '@orpc/server'
import { SystemObjectSchema } from '../components'

export const getAirQuality = os
  .route({
    method: 'GET',
    path: '/AirQuality',
    tags: ['AirQuality'],
    summary: 'Gets air quality data feed',
  })
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
