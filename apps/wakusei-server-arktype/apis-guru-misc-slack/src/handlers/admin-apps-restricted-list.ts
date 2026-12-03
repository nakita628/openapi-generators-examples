import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAdminAppsRestrictedList = os
  .route({
    method: 'GET',
    path: '/admin.apps.restricted.list',
    tags: ['admin.apps.restricted', 'admin'],
    description: 'List restricted apps for an org or workspace.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      token: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'team_id?': type('string'),
      'enterprise_id?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
