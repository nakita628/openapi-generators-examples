import { os } from '@orpc/server'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['Metrics'],
    summary: 'Query server for exposed Prometheus metrics',
    description: 'See Prometheus documentation for a complete data model.',
    successDescription: 'Successfully returned Prometheus metrics',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
