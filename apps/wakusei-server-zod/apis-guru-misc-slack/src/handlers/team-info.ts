import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsTeamSchema } from '../components'

export const getTeamInfo = os
  .route({
    method: 'GET',
    path: '/team.info',
    tags: ['team'],
    description: 'Gets information about the current team.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string(), team: z.string().exactOptional() }))
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema, team: ObjsTeamSchema })
      .meta({ description: 'Schema for successful response from team.info method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
