import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAppsPermissionsResourcesList = os
  .route({
    method: 'GET',
    path: '/apps.permissions.resources.list',
    tags: ['apps.permissions.resources', 'apps'],
    description: 'Returns list of resource grants this app has on a team.',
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
    type({
      ok: DefsOkTrueSchema,
      resources: type(type({ 'id?': 'string', 'type?': 'string' })).array(),
      'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
      '+': 'delete',
    }).describe('Schema for successful response apps.permissions.resources.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
