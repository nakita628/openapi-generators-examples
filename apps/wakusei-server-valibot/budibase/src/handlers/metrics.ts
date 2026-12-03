import { os } from '@orpc/server'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['metrics'],
    summary: 'Retrieve Budibase tenant metrics',
    description: 'Output metrics in OpenMetrics format compatible with Prometheus',
    successDescription: 'Returns tenant metrics.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
