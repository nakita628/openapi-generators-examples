import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAppsPermissionsUsersList = os
  .route({
    method: 'GET',
    path: '/apps.permissions.users.list',
    tags: ['apps.permissions.users', 'apps'],
    description: 'Returns list of user grants and corresponding scopes this app has on a team.',
    successDescription: 'Typical successful paginated response',
  })
  .input(
    type({
      token: type('string'),
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
