import { os } from '@orpc/server'

export const getStreamHep = os
  .route({ method: 'GET', path: '/stream/hep', tags: ['Stream'], summary: 'WebSocket HEP stream' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
