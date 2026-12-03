import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(TimeZoneSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
