import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getTeamBillableInfo = os
  .route({
    method: 'GET',
    path: '/team.billableInfo',
    tags: ['team'],
    description: 'Gets billable users information for the current team.',
    successDescription: 'Typical success response',
  })
  .input(type({ token: type('string'), 'user?': type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
