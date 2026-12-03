import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      owner: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      owner: v.string(),
      type: v.string(),
      name: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(PackageSchema))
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
  .input(v.object({ owner: v.string(), type: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeNameLatest = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}/-/latest',
    tags: ['package'],
    summary: 'Gets the latest version of a package',
    successDescription: 'Package',
  })
  .input(v.object({ owner: v.string(), type: v.string(), name: v.string() }))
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
  .input(v.object({ owner: v.string(), type: v.string(), name: v.string(), repo_name: v.string() }))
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
  .input(v.object({ owner: v.string(), type: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeNameVersion = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}/{version}',
    tags: ['package'],
    summary: 'Gets a package',
    successDescription: 'Package',
  })
  .input(v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }))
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
  .input(v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeNameVersionFiles = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}/{version}/files',
    tags: ['package'],
    summary: 'Gets all files of a package',
    successDescription: 'PackageFileList',
  })
  .input(v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }))
  .output(v.array(PackageFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
