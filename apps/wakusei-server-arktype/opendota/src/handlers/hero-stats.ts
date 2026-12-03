import { os } from '@orpc/server'

export const getHeroStats = os
  .route({
    method: 'GET',
    path: '/heroStats',
    tags: ['hero stats'],
    summary: 'GET /heroStats',
    description: 'Get stats about hero performance in recent matches',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
