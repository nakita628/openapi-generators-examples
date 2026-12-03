import { os } from '@orpc/server'
import * as v from 'valibot'
import { PackageInfoSchema } from '../components'

export const getPackages = os
  .route({
    method: 'GET',
    path: '/Packages',
    tags: ['Plugin'],
    summary: 'Gets available packages.',
    successDescription: 'Available packages returned.',
  })
  .output(v.array(PackageInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesName = os
  .route({
    method: 'GET',
    path: '/Packages/{name}',
    tags: ['Plugin'],
    summary: 'Gets a package by name or assembly GUID.',
    successDescription: 'Package retrieved.',
  })
  .input(
    v.object({
      name: v.string(),
      assemblyGuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PackageInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPackagesInstalledName = os
  .route({
    method: 'POST',
    path: '/Packages/Installed/{name}',
    tags: ['Plugin'],
    summary: 'Installs a package.',
    successStatus: 204,
    successDescription: 'Package found.',
  })
  .input(
    v.object({
      name: v.string(),
      assemblyGuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      version: v.optional(v.string()),
      repositoryUrl: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePackagesInstallingPackageId = os
  .route({
    method: 'DELETE',
    path: '/Packages/Installing/{packageId}',
    tags: ['Plugin'],
    summary: 'Cancels a package installation.',
    successStatus: 204,
    successDescription: 'Installation cancelled.',
  })
  .input(
    v.object({
      packageId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
