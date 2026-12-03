import { os } from '@orpc/server'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    summary: 'HTML status page',
    successDescription: 'Status page',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
