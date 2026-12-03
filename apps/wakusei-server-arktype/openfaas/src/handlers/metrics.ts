import { os } from '@orpc/server'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['internal'],
    summary: 'Prometheus metrics',
    description: 'Prometheus metrics for the gateway',
    successDescription: 'Prometheus metrics in text format',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
