import { os } from '@orpc/server'

export const getHealthz = os
  .route({
    method: 'GET',
    path: '/healthz',
    tags: ['internal'],
    summary: 'Healthcheck',
    description: 'Healthcheck for the gateway, indicates if the gateway is running and available',
    successDescription: 'Healthy',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
