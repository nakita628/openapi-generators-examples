import { os } from '@orpc/server'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    summary: 'Health check',
    description: 'Health check',
    successDescription: 'The service is healthy',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
