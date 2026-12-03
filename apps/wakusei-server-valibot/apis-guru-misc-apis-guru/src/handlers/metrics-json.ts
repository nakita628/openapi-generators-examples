import { os } from '@orpc/server'
import { MetricsSchema } from '../components'

export const getMetricsJson = os
  .route({
    method: 'GET',
    path: '/metrics.json',
    tags: ['APIs'],
    summary: 'Get basic metrics',
    description:
      'Some basic metrics for the entire directory.\nJust stunning numbers to put on a front page and are intended purely for WoW effect :)\n',
  })
  .output(MetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
