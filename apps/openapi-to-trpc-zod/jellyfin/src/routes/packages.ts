import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PackageInfoSchema } from '../components'

const t = initTRPC.create()

export const PackagesRouter = t.router({
  getPackages: t.procedure.output(z.array(PackageInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPackagesName: t.procedure
    .input(z.object({ name: z.string(), assemblyGuid: z.uuid().exactOptional() }))
    .output(PackageInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesInstalledName: t.procedure
    .input(
      z.object({
        name: z.string(),
        assemblyGuid: z.uuid().exactOptional(),
        version: z.string().exactOptional(),
        repositoryUrl: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesInstallingPackageId: t.procedure
    .input(z.object({ packageId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
