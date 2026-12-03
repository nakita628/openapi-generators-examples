import { os } from '@orpc/server'
import { type } from 'arktype'
import { TimeZoneSchema } from '../components'

export const getTimeZones = os
  .route({
    method: 'GET',
    path: '/time_zones',
    tags: ['Time Zones'],
    summary: 'List time zones',
    description: 'Lists time zones.',
    successDescription: 'Success',
  })
  .output(type(TimeZoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
