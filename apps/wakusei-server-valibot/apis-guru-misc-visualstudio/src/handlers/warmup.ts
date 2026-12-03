import { os } from '@orpc/server'

export const getWarmup = os
  .route({ method: 'GET', path: '/warmup', tags: ['Warmup'], successDescription: 'Success' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
