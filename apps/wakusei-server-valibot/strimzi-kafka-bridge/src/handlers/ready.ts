import { os } from '@orpc/server'

export const getReady = os
  .route({
    method: 'GET',
    path: '/ready',
    description: 'Check if the bridge is ready and can accept requests.',
    successDescription: 'The bridge is ready.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
