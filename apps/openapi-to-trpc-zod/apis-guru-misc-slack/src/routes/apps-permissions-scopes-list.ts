import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsScopesSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsScopesListRouter = t.router({
  getAppsPermissionsScopesList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
