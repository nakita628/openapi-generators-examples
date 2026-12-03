import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsTeamSchema } from '../components'

export const getTeamInfo = os
  .route({
    method: 'GET',
    path: '/team.info',
    tags: ['team'],
    description: 'Gets information about the current team.',
    successDescription: 'Typical success response',
  })
  .input(type({ token: type('string'), 'team?': type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, team: ObjsTeamSchema, '+': 'reject' }).describe(
      'Schema for successful response from team.info method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
