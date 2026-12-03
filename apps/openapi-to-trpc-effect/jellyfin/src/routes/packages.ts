import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PackageInfoSchema } from '../components'

const t = initTRPC.create()

export const PackagesRouter = t.router({
  getPackages: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PackageInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          assemblyGuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PackageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesInstalledName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          assemblyGuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          version: Schema.optionalKey(Schema.String),
          repositoryUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesInstallingPackageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ packageId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
