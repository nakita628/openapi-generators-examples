import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ classification: v.optional(v.string()), conference: v.optional(v.string()) }))
  .output(v.array(ScoreboardGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
