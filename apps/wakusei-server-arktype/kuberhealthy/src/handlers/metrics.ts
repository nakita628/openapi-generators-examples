import { os } from '@orpc/server'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    summary: 'Retrieve Prometheus metrics for checks',
    successDescription: 'Metrics in Prometheus format',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
