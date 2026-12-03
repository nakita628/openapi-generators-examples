import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      'service-name': v.string(),
      period: v.optional(
        v.pipe(
          v.picklist(['hour', 'week', 'year', 'month', 'day']),
          v.description('Metrics time period (default: hour)'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ metrics: v.object({}) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
