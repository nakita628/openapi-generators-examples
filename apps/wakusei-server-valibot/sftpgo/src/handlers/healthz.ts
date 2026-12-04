import { os } from '@orpc/server'

export const getHealthz = os
  .route({
    method: 'GET',
    path: '/healthz',
    tags: ['healthcheck'],
    summary: 'health check',
    description:
      'This endpoint can be used to check if the application is running and responding to requests',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
