import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsResourcesSchema, ObjsScopesSchema } from '../components'

export const getAppsPermissionsInfo = os
  .route({
    method: 'GET',
    path: '/apps.permissions.info',
    tags: ['apps.permissions', 'apps'],
    description: 'Returns list of permissions this app has on a team.',
    successDescription: 'Standard success response when used with a user token',
  })
  .input(z.object({ token: z.string().exactOptional() }))
  .output(
    z
      .strictObject({
        info: z.object({
          app_home: z.object({
            resources: ObjsResourcesSchema.exactOptional(),
            scopes: ObjsScopesSchema.exactOptional(),
          }),
          channel: z.object({
            resources: ObjsResourcesSchema.exactOptional(),
            scopes: ObjsScopesSchema.exactOptional(),
          }),
          group: z.object({
            resources: ObjsResourcesSchema.exactOptional(),
            scopes: ObjsScopesSchema.exactOptional(),
          }),
          im: z.object({
            resources: ObjsResourcesSchema.exactOptional(),
            scopes: ObjsScopesSchema.exactOptional(),
          }),
          mpim: z.object({
            resources: ObjsResourcesSchema.exactOptional(),
            scopes: ObjsScopesSchema.exactOptional(),
          }),
          team: z.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
        }),
        ok: DefsOkTrueSchema,
      })
      .meta({ description: 'Schema for successful response from apps.permissions.info method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
