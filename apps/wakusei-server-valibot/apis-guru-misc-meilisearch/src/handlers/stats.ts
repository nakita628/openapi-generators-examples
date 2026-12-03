import { os } from '@orpc/server'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['Stats'],
    summary: 'Global stats',
    description: 'Global stats',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
