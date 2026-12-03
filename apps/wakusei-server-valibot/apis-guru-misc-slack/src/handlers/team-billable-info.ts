import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getTeamBillableInfo = os
  .route({
    method: 'GET',
    path: '/team.billableInfo',
    tags: ['team'],
    description: 'Gets billable users information for the current team.',
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.string(), user: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
