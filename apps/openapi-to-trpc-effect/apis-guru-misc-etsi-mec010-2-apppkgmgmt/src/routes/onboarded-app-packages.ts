import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const onboardedAppPackagesRouter = t.router({
  getOnboardedAppPackagesAppDIdAppd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appDId: Schema.String,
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
  getOnboardedAppPackagesAppDIdPackageContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appDId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOnboardedAppPackagesAppDIdPackageContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appDId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
