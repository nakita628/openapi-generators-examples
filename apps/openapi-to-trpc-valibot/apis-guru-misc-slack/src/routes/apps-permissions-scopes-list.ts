import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsScopesSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsScopesListRouter = t.router({
  getAppsPermissionsScopesList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
