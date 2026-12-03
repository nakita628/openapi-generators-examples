import { os } from '@orpc/server'

export const getMarketsThis = os
  .route({
    method: 'GET',
    path: '/markets/this',
    tags: ['markets : This marketplace'],
    summary: 'Returns the current marketplace',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
