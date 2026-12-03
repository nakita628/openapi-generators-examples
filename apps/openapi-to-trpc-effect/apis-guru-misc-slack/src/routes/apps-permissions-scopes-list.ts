import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsScopesSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsScopesListRouter = t.router({
  getAppsPermissionsScopesList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: DefsOkTrueSchema,
          scopes: Schema.Struct({
            app_home: Schema.optionalKey(ObjsScopesSchema),
            channel: Schema.optionalKey(ObjsScopesSchema),
            group: Schema.optionalKey(ObjsScopesSchema),
            im: Schema.optionalKey(ObjsScopesSchema),
            mpim: Schema.optionalKey(ObjsScopesSchema),
            team: Schema.optionalKey(ObjsScopesSchema),
            user: Schema.optionalKey(ObjsScopesSchema),
          }),
        }).annotate({
          description: 'Schema for successful response api.permissions.scopes.list method',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
