import { os } from '@orpc/server'

export const getReady = os
  .route({
    method: 'GET',
    path: '/ready',
    tags: ['system'],
    summary: 'Readiness probe',
    description: 'Check if the application is ready to accept requests',
    successDescription: 'Application is ready',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
