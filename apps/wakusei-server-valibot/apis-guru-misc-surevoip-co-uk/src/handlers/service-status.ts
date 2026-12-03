import { os } from '@orpc/server'

export const getServiceStatus = os
  .route({
    method: 'GET',
    path: '/service-status',
    tags: ['support'],
    summary: 'List all Service Status messages',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
