import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsResourcesSchema, ObjsScopesSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsInfoRouter = t.router({
  getAppsPermissionsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
