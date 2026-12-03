import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PackageFileSchema, PackageSchema } from '../components'

const t = initTRPC.create()

export const packagesRouter = t.router({
  getPackagesOwner: t.procedure
    .input(
      v.object({
        owner: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(PackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeName: t.procedure
    .input(
      v.object({
        owner: v.string(),
        type: v.string(),
        name: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(PackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesOwnerTypeName: t.procedure
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameLatest: t.procedure
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string() }))
    .output(PackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesOwnerTypeNameLinkRepoName: t.procedure
    .input(
      v.object({ owner: v.string(), type: v.string(), name: v.string(), repo_name: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesOwnerTypeNameUnlink: t.procedure
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameVersion: t.procedure
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }))
    .output(PackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesOwnerTypeNameVersion: t.procedure
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameVersionFiles: t.procedure
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }))
    .output(v.array(PackageFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
