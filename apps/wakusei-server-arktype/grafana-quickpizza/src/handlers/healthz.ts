import { os } from '@orpc/server'

export const getHealthz = os
  .route({
    method: 'GET',
    path: '/healthz',
    tags: ['system'],
    summary: 'Liveness probe',
    description: 'Check if the application is live',
    successDescription: 'Application is live',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
