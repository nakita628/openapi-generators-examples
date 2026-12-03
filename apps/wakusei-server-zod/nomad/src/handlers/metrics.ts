import { os } from '@orpc/server'
import * as z from 'zod'
import { MetricsSummarySchema } from '../components'

export const getMetrics = os
  .route({ method: 'GET', path: '/metrics', tags: ['Metrics'] })
  .input(z.object({ format: z.string().exactOptional() }))
  .output(MetricsSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
