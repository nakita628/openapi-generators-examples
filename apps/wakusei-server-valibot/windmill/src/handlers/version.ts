import { os } from '@orpc/server'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['settings'],
    summary: 'get backend version',
    successDescription: 'git version of backend',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
