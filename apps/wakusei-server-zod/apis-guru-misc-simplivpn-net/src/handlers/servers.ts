import { os } from '@orpc/server'

export const getServers = os
  .route({ method: 'GET', path: '/servers', tags: ['SimpliVPNAPI'], successDescription: 'Success' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
