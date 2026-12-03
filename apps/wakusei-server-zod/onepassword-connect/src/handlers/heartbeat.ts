import { os } from '@orpc/server'

export const getHeartbeat = os
  .route({
    method: 'GET',
    path: '/heartbeat',
    tags: ['Health'],
    summary: 'Ping the server for liveness',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
