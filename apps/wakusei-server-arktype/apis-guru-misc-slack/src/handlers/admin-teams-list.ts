import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAdminTeamsList = os
  .route({
    method: 'GET',
    path: '/admin.teams.list',
    tags: ['admin.teams', 'admin'],
    description: 'List all teams on an Enterprise organization',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
