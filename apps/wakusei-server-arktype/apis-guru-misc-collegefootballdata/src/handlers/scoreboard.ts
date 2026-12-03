import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'classification?': type('string'), 'conference?': type('string') }))
  .output(type(ScoreboardGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
