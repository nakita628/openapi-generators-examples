import { os } from '@orpc/server'
import * as z from 'zod'
import { PackageInfoSchema } from '../components'

export const getPackages = os
  .route({
    method: 'GET',
    path: '/Packages',
    tags: ['Package'],
    summary: 'Gets available packages.',
    successDescription: 'Available packages returned.',
  })
  .output(z.array(PackageInfoSchema))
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
  .input(z.object({ packageId: z.uuid().meta({ description: 'Installation Id.' }) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
