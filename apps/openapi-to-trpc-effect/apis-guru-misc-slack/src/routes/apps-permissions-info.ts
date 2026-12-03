import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsResourcesSchema, ObjsScopesSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsInfoRouter = t.router({
  getAppsPermissionsInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            info: Schema.Struct({
              app_home: Schema.Struct({
                resources: Schema.optionalKey(ObjsResourcesSchema),
                scopes: Schema.optionalKey(ObjsScopesSchema),
              }),
              channel: Schema.Struct({
                resources: Schema.optionalKey(ObjsResourcesSchema),
                scopes: Schema.optionalKey(ObjsScopesSchema),
              }),
              group: Schema.Struct({
                resources: Schema.optionalKey(ObjsResourcesSchema),
                scopes: Schema.optionalKey(ObjsScopesSchema),
              }),
              im: Schema.Struct({
                resources: Schema.optionalKey(ObjsResourcesSchema),
                scopes: Schema.optionalKey(ObjsScopesSchema),
              }),
              mpim: Schema.Struct({
                resources: Schema.optionalKey(ObjsResourcesSchema),
                scopes: Schema.optionalKey(ObjsScopesSchema),
              }),
              team: Schema.Struct({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
            }),
            ok: DefsOkTrueSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['info', 'ok'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response from apps.permissions.info method',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
