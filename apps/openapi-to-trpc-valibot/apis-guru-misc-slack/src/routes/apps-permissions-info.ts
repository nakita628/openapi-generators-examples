import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsResourcesSchema, ObjsScopesSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsInfoRouter = t.router({
  getAppsPermissionsInfo: t.procedure
    .input(v.partial(v.object({ token: v.string() })))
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
            group: v.partial(
              v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
            ),
            im: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
            mpim: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
            team: v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
          }),
          ok: DefsOkTrueSchema,
        }),
        v.description('Schema for successful response from apps.permissions.info method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
