import { os } from '@orpc/server'
import * as z from 'zod'

export const postDbaasServiceMetricsServiceName = os
  .route({
    method: 'POST',
    path: '/dbaas-service-metrics/{service-name}',
    tags: ['dbaas'],
    summary: 'Get metrics of DBaaS service',
    description: 'Get metrics of DBaaS service',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': z.string(),
      period: z
        .enum(['hour', 'week', 'year', 'month', 'day'])
        .meta({ description: 'Metrics time period (default: hour)' })
        .exactOptional(),
    }),
  )
  .output(z.object({ metrics: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
