import { os } from '@orpc/server'

export const getHealthz = os
  .route({
    method: 'GET',
    path: '/healthz',
    summary: 'Quick health check',
    successDescription: 'Service is healthy',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
