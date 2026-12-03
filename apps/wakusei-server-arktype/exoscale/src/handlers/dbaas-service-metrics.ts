import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'service-name': type('string'),
      'period?': type("'hour' | 'week' | 'year' | 'month' | 'day'").describe(
        'Metrics time period (default: hour)',
      ),
    }),
  )
  .output(type({ 'metrics?': type({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
