import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsScopesSchema } from '../components'

export const getAppsPermissionsScopesList = os
  .route({
    method: 'GET',
    path: '/apps.permissions.scopes.list',
    tags: ['apps.permissions.scopes', 'apps'],
    description: 'Returns list of scopes this app has on a team.',
    successDescription: 'Typical successful paginated response',
  })
  .input(type({ token: type('string') }))
  .output(
    type({
      ok: DefsOkTrueSchema,
      scopes: type({
        'app_home?': ObjsScopesSchema,
        'channel?': ObjsScopesSchema,
        'group?': ObjsScopesSchema,
        'im?': ObjsScopesSchema,
        'mpim?': ObjsScopesSchema,
        'team?': ObjsScopesSchema,
        'user?': ObjsScopesSchema,
        '+': 'delete',
      }),
      '+': 'delete',
    }).describe('Schema for successful response api.permissions.scopes.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
