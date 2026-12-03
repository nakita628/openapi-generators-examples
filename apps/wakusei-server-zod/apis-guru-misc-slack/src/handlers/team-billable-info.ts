import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getTeamBillableInfo = os
  .route({
    method: 'GET',
    path: '/team.billableInfo',
    tags: ['team'],
    description: 'Gets billable users information for the current team.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string(), user: z.string().exactOptional() }))
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
