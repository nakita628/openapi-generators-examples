import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PackageFileSchema, PackageSchema } from '../components'

const t = initTRPC.create()

export const packagesRouter = t.router({
  getPackagesOwner: t.procedure
    .input(
      z.object({
        owner: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        type: z
          .enum([
            'alpine',
            'arch',
            'cargo',
            'chef',
            'composer',
            'conan',
            'conda',
            'container',
            'cran',
            'debian',
            'generic',
            'go',
            'helm',
            'maven',
            'npm',
            'nuget',
            'pub',
            'pypi',
            'rpm',
            'rubygems',
            'swift',
            'terraform',
            'terraform-module',
            'vagrant',
          ])
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(z.array(PackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeName: t.procedure
    .input(
      z.object({
        owner: z.string(),
        type: z.string(),
        name: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(PackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesOwnerTypeName: t.procedure
    .input(z.object({ owner: z.string(), type: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameLatest: t.procedure
    .input(z.object({ owner: z.string(), type: z.string(), name: z.string() }))
    .output(PackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesOwnerTypeNameLinkRepoName: t.procedure
    .input(
      z.object({ owner: z.string(), type: z.string(), name: z.string(), repo_name: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesOwnerTypeNameUnlink: t.procedure
    .input(z.object({ owner: z.string(), type: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameVersion: t.procedure
    .input(z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }))
    .output(PackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesOwnerTypeNameVersion: t.procedure
    .input(z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameVersionFiles: t.procedure
    .input(z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }))
    .output(z.array(PackageFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
