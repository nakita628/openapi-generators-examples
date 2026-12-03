import { os } from '@orpc/server'
import * as z from 'zod'
import { PackageFileSchema, PackageSchema } from '../components'

export const getPackagesOwner = os
  .route({
    method: 'GET',
    path: '/packages/{owner}',
    tags: ['package'],
    summary: 'Gets all packages of an owner',
    successDescription: 'PackageList',
  })
  .input(
    z.object({
      owner: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeName = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}',
    tags: ['package'],
    summary: 'Gets all versions of a package',
    successDescription: 'PackageList',
  })
  .input(
    z.object({
      owner: z.string(),
      type: z.string(),
      name: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PackageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePackagesOwnerTypeName = os
  .route({
    method: 'DELETE',
    path: '/packages/{owner}/{type}/{name}',
    tags: ['package'],
    summary: 'Delete a package',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ owner: z.string(), type: z.string(), name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeNameLatest = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}/-/latest',
    tags: ['package'],
    summary: 'Gets the latest version of a package',
    successDescription: 'Package',
  })
  .input(z.object({ owner: z.string(), type: z.string(), name: z.string() }))
  .output(PackageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPackagesOwnerTypeNameLinkRepoName = os
  .route({
    method: 'POST',
    path: '/packages/{owner}/{type}/{name}/-/link/{repo_name}',
    tags: ['package'],
    summary: 'Link a package to a repository',
    successStatus: 201,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ owner: z.string(), type: z.string(), name: z.string(), repo_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPackagesOwnerTypeNameUnlink = os
  .route({
    method: 'POST',
    path: '/packages/{owner}/{type}/{name}/-/unlink',
    tags: ['package'],
    summary: 'Unlink a package from a repository',
    successStatus: 201,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ owner: z.string(), type: z.string(), name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeNameVersion = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}/{version}',
    tags: ['package'],
    summary: 'Gets a package',
    successDescription: 'Package',
  })
  .input(z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }))
  .output(PackageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePackagesOwnerTypeNameVersion = os
  .route({
    method: 'DELETE',
    path: '/packages/{owner}/{type}/{name}/{version}',
    tags: ['package'],
    summary: 'Delete a package version',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeNameVersionFiles = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}/{version}/files',
    tags: ['package'],
    summary: 'Gets all files of a package',
    successDescription: 'PackageFileList',
  })
  .input(z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }))
  .output(z.array(PackageFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
