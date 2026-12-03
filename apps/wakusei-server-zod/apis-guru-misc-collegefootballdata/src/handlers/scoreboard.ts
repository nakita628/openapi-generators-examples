import { os } from '@orpc/server'
import * as z from 'zod'
import { ScoreboardGameSchema } from '../components'

export const getScoreboard = os
  .route({
    method: 'GET',
    path: '/scoreboard',
    tags: ['games'],
    summary: 'Live game results (Patreon only)',
    description: 'Get live game results',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      classification: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  )
  .output(z.array(ScoreboardGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
