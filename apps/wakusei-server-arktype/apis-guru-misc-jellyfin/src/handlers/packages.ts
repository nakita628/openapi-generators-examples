import { os } from '@orpc/server'
import { type } from 'arktype'
import { PackageInfoSchema } from '../components'

export const getPackages = os
  .route({
    method: 'GET',
    path: '/Packages',
    tags: ['Package'],
    summary: 'Gets available packages.',
    successDescription: 'Available packages returned.',
  })
  .output(type(PackageInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPackagesInstalledName = os
  .route({
    method: 'POST',
    path: '/Packages/Installed/{name}',
    tags: ['Package'],
    summary: 'Installs a package.',
    successStatus: 204,
    successDescription: 'Package found.',
  })
  .input(
    type({
      name: type('string').describe('Package name.'),
      'assemblyGuid?': type('string.uuid | null').describe('GUID of the associated assembly.'),
      'version?': type('string | null').describe('Optional version. Defaults to latest version.'),
      'repositoryUrl?': type('string | null').describe(
        'Optional. Specify the repository to install from.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePackagesInstallingPackageId = os
  .route({
    method: 'DELETE',
    path: '/Packages/Installing/{packageId}',
    tags: ['Package'],
    summary: 'Cancels a package installation.',
    successStatus: 204,
    successDescription: 'Installation cancelled.',
  })
  .input(type({ packageId: type('string.uuid').describe('Installation Id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesName = os
  .route({
    method: 'GET',
    path: '/Packages/{name}',
    tags: ['Package'],
    summary: 'Gets a package by name or assembly GUID.',
    successDescription: 'Package retrieved.',
  })
  .input(
    type({
      name: type('string').describe('The name of the package.'),
      'assemblyGuid?': type('string.uuid | null').describe('The GUID of the associated assembly.'),
    }),
  )
  .output(PackageInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
