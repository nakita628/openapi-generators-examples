import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsResourcesSchema, ObjsScopesSchema } from '../components'

export const getAppsPermissionsInfo = os
  .route({
    method: 'GET',
    path: '/apps.permissions.info',
    tags: ['apps.permissions', 'apps'],
    description: 'Returns list of permissions this app has on a team.',
    successDescription: 'Standard success response when used with a user token',
  })
  .input(v.object({ token: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.strictObject({
        info: v.object({
          app_home: v.partial(
            v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
          ),
          channel: v.partial(
            v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
          ),
          group: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
          im: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
          mpim: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
          team: v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
        }),
        ok: DefsOkTrueSchema,
      }),
      v.description('Schema for successful response from apps.permissions.info method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
