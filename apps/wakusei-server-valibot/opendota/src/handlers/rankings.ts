import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRankings = os
  .route({
    method: 'GET',
    path: '/rankings',
    tags: ['rankings'],
    summary: 'GET /rankings',
    description: 'Top players by hero',
    successDescription: 'Success',
  })
  .input(v.object({ hero_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
