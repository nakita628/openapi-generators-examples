import { os } from '@orpc/server'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    description: 'Health check, returns 200 and no body if service is running',
    successDescription: 'Empty body on success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
