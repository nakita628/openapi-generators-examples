import { os } from '@orpc/server'
import * as z from 'zod'
import { PackageInfoSchema } from '../components'

export const getPackages = os
  .route({
    method: 'GET',
    path: '/Packages',
    tags: ['Plugin'],
    summary: 'Gets available packages.',
    successDescription: 'Available packages returned.',
  })
  .output(z.array(PackageInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagesName = os
  .route({
    method: 'GET',
    path: '/Packages/{name}',
    tags: ['Plugin'],
    summary: 'Gets a package by name or assembly GUID.',
    successDescription: 'Package retrieved.',
  })
  .input(z.object({ name: z.string(), assemblyGuid: z.uuid().exactOptional() }))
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
    z.object({
      name: z.string(),
      assemblyGuid: z.uuid().exactOptional(),
      version: z.string().exactOptional(),
      repositoryUrl: z.string().exactOptional(),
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
  .input(z.object({ packageId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
