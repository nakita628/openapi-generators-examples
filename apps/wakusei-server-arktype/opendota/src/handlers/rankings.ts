import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRankings = os
  .route({
    method: 'GET',
    path: '/rankings',
    tags: ['rankings'],
    summary: 'GET /rankings',
    description: 'Top players by hero',
    successDescription: 'Success',
  })
  .input(type({ hero_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
