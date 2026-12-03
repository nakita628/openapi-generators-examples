import { os } from '@orpc/server'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['Stats'],
    summary: 'Version',
    description: 'Version',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
