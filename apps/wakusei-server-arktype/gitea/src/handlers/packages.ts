import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      owner: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type.enumerated(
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
      ),
      'q?': type('string'),
    }),
  )
  .output(type(PackageSchema).array())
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
    type({
      owner: type('string'),
      type: type('string'),
      name: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PackageSchema).array())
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
  .input(type({ owner: type('string'), type: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeNameLatest = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}/-/latest',
    tags: ['package'],
    summary: 'Gets the latest version of a package',
    successDescription: 'Package',
  })
  .input(type({ owner: type('string'), type: type('string'), name: type('string') }))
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
  .input(
    type({
      owner: type('string'),
      type: type('string'),
      name: type('string'),
      repo_name: type('string'),
    }),
  )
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
  .input(type({ owner: type('string'), type: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeNameVersion = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}/{version}',
    tags: ['package'],
    summary: 'Gets a package',
    successDescription: 'Package',
  })
  .input(
    type({
      owner: type('string'),
      type: type('string'),
      name: type('string'),
      version: type('string'),
    }),
  )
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
  .input(
    type({
      owner: type('string'),
      type: type('string'),
      name: type('string'),
      version: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesOwnerTypeNameVersionFiles = os
  .route({
    method: 'GET',
    path: '/packages/{owner}/{type}/{name}/{version}/files',
    tags: ['package'],
    summary: 'Gets all files of a package',
    successDescription: 'PackageFileList',
  })
  .input(
    type({
      owner: type('string'),
      type: type('string'),
      name: type('string'),
      version: type('string'),
    }),
  )
  .output(type(PackageFileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
