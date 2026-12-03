import { os } from '@orpc/server'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['health'],
    summary: 'GET /health',
    description: 'Get service health data',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
