import { os } from '@orpc/server'

export const getHealthy = os
  .route({
    method: 'GET',
    path: '/healthy',
    description:
      'Check if the bridge is running. This does not necessarily imply that it is ready to accept requests.',
    successDescription: 'The bridge is healthy.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
