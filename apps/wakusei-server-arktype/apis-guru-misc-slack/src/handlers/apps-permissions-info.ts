import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsResourcesSchema, ObjsScopesSchema } from '../components'

export const getAppsPermissionsInfo = os
  .route({
    method: 'GET',
    path: '/apps.permissions.info',
    tags: ['apps.permissions', 'apps'],
    description: 'Returns list of permissions this app has on a team.',
    successDescription: 'Standard success response when used with a user token',
  })
  .input(type({ 'token?': type('string') }))
  .output(
    type({
      info: type({
        app_home: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        channel: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        group: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        im: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        mpim: type({ 'resources?': ObjsResourcesSchema, 'scopes?': ObjsScopesSchema }),
        team: type({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
      }),
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from apps.permissions.info method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
