import { os } from '@orpc/server'

export const getIpAddress = os
  .route({
    method: 'GET',
    path: '/ip-address',
    tags: ['support'],
    summary: 'Return the IP address from where your API request originated',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
