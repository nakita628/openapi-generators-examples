import { os } from '@orpc/server'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['system'],
    summary: 'Prometheus metrics',
    description: 'Get Prometheus metrics',
    successDescription: 'Metrics returned',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
