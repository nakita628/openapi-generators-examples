import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAdminTeamsOwnersList = os
  .route({
    method: 'GET',
    path: '/admin.teams.owners.list',
    tags: ['admin.teams.owners', 'admin'],
    description: 'List all of the owners on a given workspace.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      token: type('string'),
      team_id: type('string'),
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
