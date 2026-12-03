import { os } from '@orpc/server'
import * as z from 'zod'

export const getRankings = os
  .route({
    method: 'GET',
    path: '/rankings',
    tags: ['rankings'],
    summary: 'GET /rankings',
    description: 'Top players by hero',
    successDescription: 'Success',
  })
  .input(z.object({ hero_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
