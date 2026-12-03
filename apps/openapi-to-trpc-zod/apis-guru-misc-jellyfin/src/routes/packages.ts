import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PackageInfoSchema } from '../components'

const t = initTRPC.create()

export const PackagesRouter = t.router({
  getPackages: t.procedure.output(z.array(PackageInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPackagesInstalledName: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Package name.' }),
        assemblyGuid: z
          .uuid()
          .nullable()
          .meta({ description: 'GUID of the associated assembly.' })
          .exactOptional(),
        version: z
          .string()
          .nullable()
          .meta({ description: 'Optional version. Defaults to latest version.' })
          .exactOptional(),
        repositoryUrl: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify the repository to install from.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesInstallingPackageId: t.procedure
    .input(z.object({ packageId: z.uuid().meta({ description: 'Installation Id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesName: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the package.' }),
        assemblyGuid: z
          .uuid()
          .nullable()
          .meta({ description: 'The GUID of the associated assembly.' })
          .exactOptional(),
      }),
    )
    .output(PackageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
