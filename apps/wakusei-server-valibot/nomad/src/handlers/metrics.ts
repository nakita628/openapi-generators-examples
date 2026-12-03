import { os } from '@orpc/server'
import * as v from 'valibot'
import { MetricsSummarySchema } from '../components'

export const getMetrics = os
  .route({ method: 'GET', path: '/metrics', tags: ['Metrics'] })
  .input(v.object({ format: v.optional(v.string()) }))
  .output(MetricsSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
