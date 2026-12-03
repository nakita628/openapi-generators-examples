import { os } from '@orpc/server'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    description: 'Retrieves the bridge metrics in Prometheus format.',
    successDescription: 'Metrics in Prometheus format retrieved successfully.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
