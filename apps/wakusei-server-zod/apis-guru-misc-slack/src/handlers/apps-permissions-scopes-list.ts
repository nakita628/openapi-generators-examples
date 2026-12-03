import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsScopesSchema } from '../components'

export const getAppsPermissionsScopesList = os
  .route({
    method: 'GET',
    path: '/apps.permissions.scopes.list',
    tags: ['apps.permissions.scopes', 'apps'],
    description: 'Returns list of scopes this app has on a team.',
    successDescription: 'Typical successful paginated response',
  })
  .input(z.object({ token: z.string() }))
  .output(
    z
      .looseObject({
        ok: DefsOkTrueSchema,
        scopes: z.looseObject({
          app_home: ObjsScopesSchema.exactOptional(),
          channel: ObjsScopesSchema.exactOptional(),
          group: ObjsScopesSchema.exactOptional(),
          im: ObjsScopesSchema.exactOptional(),
          mpim: ObjsScopesSchema.exactOptional(),
          team: ObjsScopesSchema.exactOptional(),
          user: ObjsScopesSchema.exactOptional(),
        }),
      })
      .meta({ description: 'Schema for successful response api.permissions.scopes.list method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
