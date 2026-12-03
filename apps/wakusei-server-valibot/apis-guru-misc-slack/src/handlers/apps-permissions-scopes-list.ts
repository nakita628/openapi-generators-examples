import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsScopesSchema } from '../components'

export const getAppsPermissionsScopesList = os
  .route({
    method: 'GET',
    path: '/apps.permissions.scopes.list',
    tags: ['apps.permissions.scopes', 'apps'],
    description: 'Returns list of scopes this app has on a team.',
    successDescription: 'Typical successful paginated response',
  })
  .input(v.object({ token: v.string() }))
  .output(
    v.pipe(
      v.looseObject({
        ok: DefsOkTrueSchema,
        scopes: v.partial(
          v.looseObject({
            app_home: ObjsScopesSchema,
            channel: ObjsScopesSchema,
            group: ObjsScopesSchema,
            im: ObjsScopesSchema,
            mpim: ObjsScopesSchema,
            team: ObjsScopesSchema,
            user: ObjsScopesSchema,
          }),
        ),
      }),
      v.description('Schema for successful response api.permissions.scopes.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
