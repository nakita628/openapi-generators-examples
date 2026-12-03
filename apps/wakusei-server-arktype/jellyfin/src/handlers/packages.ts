import { os } from '@orpc/server'
import { type } from 'arktype'
import { PackageInfoSchema } from '../components'

export const getPackages = os
  .route({
    method: 'GET',
    path: '/Packages',
    tags: ['Plugin'],
    summary: 'Gets available packages.',
    successDescription: 'Available packages returned.',
  })
  .output(type(PackageInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesName = os
  .route({
    method: 'GET',
    path: '/Packages/{name}',
    tags: ['Plugin'],
    summary: 'Gets a package by name or assembly GUID.',
    successDescription: 'Package retrieved.',
  })
  .input(type({ name: type('string'), 'assemblyGuid?': type('string.uuid') }))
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
    type({
      name: type('string'),
      'assemblyGuid?': type('string.uuid'),
      'version?': type('string'),
      'repositoryUrl?': type('string'),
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
  .input(type({ packageId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
