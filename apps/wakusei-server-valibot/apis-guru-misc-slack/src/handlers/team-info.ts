import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsTeamSchema } from '../components'

export const getTeamInfo = os
  .route({
    method: 'GET',
    path: '/team.info',
    tags: ['team'],
    description: 'Gets information about the current team.',
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.string(), team: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, team: ObjsTeamSchema }),
      v.description('Schema for successful response from team.info method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
