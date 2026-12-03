import { os } from '@orpc/server'
import { type } from 'arktype'
import { MetricsSummarySchema } from '../components'

export const getMetrics = os
  .route({ method: 'GET', path: '/metrics', tags: ['Metrics'] })
  .input(type({ 'format?': type('string') }))
  .output(MetricsSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
