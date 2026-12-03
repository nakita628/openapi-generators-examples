import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AppPkgInfoModificationsSchema, AppPkgInfoSchema, CreateAppPkgSchema } from '../components'

const t = initTRPC.create()

export const appPackagesRouter = t.router({
  getAppPackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          all_fields: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          exclude_fields: Schema.optionalKey(Schema.String),
          exclude_default: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AppPkgInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppPackages: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAppPkgSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(AppPkgInfoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppPkgInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppPackagesAppPkgId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppPackagesAppPkgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appPkgId: Schema.String,
          operationState: Schema.Literals(['DISABLED', 'ENABLED']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPkgInfoModificationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgIdAppd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appPkgId: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          all_fields: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          exclude_fields: Schema.optionalKey(Schema.String),
          exclude_default: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgIdPackageContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppPackagesAppPkgIdPackageContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
