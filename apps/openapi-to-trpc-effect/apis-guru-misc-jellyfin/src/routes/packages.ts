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
  postPackagesInstalledName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Package name.' }),
          assemblyGuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'GUID of the associated assembly.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional version. Defaults to latest version.',
            }),
          ),
          repositoryUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify the repository to install from.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesInstallingPackageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          packageId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Installation Id.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the package.' }),
          assemblyGuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The GUID of the associated assembly.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PackageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
