import { os } from '@orpc/server'

export const getStatsTop = os
  .route({
    method: 'GET',
    path: '/stats/top',
    tags: ['default'],
    description: 'Return the top 100 of most queried values.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
