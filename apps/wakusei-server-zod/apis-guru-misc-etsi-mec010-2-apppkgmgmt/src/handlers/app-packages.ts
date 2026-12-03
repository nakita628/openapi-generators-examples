import { os } from '@orpc/server'
import * as z from 'zod'
import { AppPkgInfoModificationsSchema, AppPkgInfoSchema, CreateAppPkgSchema } from '../components'

export const getAppPackages = os
  .route({
    method: 'GET',
    path: '/app_packages',
    tags: ['app-pkgm'],
    summary: 'Queries information relating to on-boarded application packages in the MEO',
    description: 'queries information relating to on-boarded application packages in the MEO',
    successDescription: 'Contains a representation of the application package resource',
  })
  .input(
    z.object({
      filter: z.string().exactOptional(),
      all_fields: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      exclude_fields: z.string().exactOptional(),
      exclude_default: z.string().exactOptional(),
    }),
  )
  .output(z.array(AppPkgInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppPackages = os
  .route({
    method: 'POST',
    path: '/app_packages',
    tags: ['app-pkgm'],
    summary: 'Create a resource for on-boarding an application package to a MEO',
    description: 'Create a resource for on-boarding an application package to a MEO',
    successStatus: 201,
    successDescription: 'Successful response for resource creation',
  })
  .input(CreateAppPkgSchema)
  .output(z.array(AppPkgInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppPackagesAppPkgId = os
  .route({
    method: 'GET',
    path: '/app_packages/{appPkgId}',
    tags: ['app-pkgm'],
    summary: 'Queries the information related to individual application package resources',
    description: 'Queries the information related to individual application package resources',
    successDescription: 'Contains a representation of the application package resource',
  })
  .input(z.object({ appPkgId: z.string() }))
  .output(AppPkgInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppPackagesAppPkgId = os
  .route({
    method: 'DELETE',
    path: '/app_packages/{appPkgId}',
    tags: ['app-pkgm'],
    summary: 'Deletes an individual application package resources',
    description: 'Deletes an individual application package resources',
    successStatus: 204,
  })
  .input(z.object({ appPkgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppPackagesAppPkgId = os
  .route({
    method: 'PATCH',
    path: '/app_packages/{appPkgId}',
    tags: ['app-pkgm'],
    summary: 'Updates the operational state of an individual application package resource',
    description: 'Updates the operational state of an individual application package resources',
    successDescription: 'Shows that the operation has been completed successfully',
  })
  .input(z.object({ appPkgId: z.string(), operationState: z.enum(['DISABLED', 'ENABLED']) }))
  .output(AppPkgInfoModificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppPackagesAppPkgIdAppd = os
  .route({
    method: 'GET',
    path: '/app_packages/{appPkgId}/appd',
    tags: ['app-pkgm'],
    summary:
      'Reads the content of the AppD of on-boarded individual application package resources.',
    description:
      'Reads the content of the AppD of on-boarded individual application package resources.',
    successDescription: 'Content of the AppD is returned.',
  })
  .input(
    z.object({
      appPkgId: z.string(),
      filter: z.string().exactOptional(),
      all_fields: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      exclude_fields: z.string().exactOptional(),
      exclude_default: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppPackagesAppPkgIdPackageContent = os
  .route({
    method: 'GET',
    path: '/app_packages/{appPkgId}/package_content',
    tags: ['app-pkgm'],
    summary: 'Fetch the onboarded application package content identified by appPkgId or appDId.',
    description:
      'Fetch the onboarded application package content identified by appPkgId or appDId.',
    successDescription:
      'The payload body shall contain a copy of the file representing the AppD or a ZIP file that contains the file or multiple files representing the AppD.',
  })
  .input(z.object({ appPkgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppPackagesAppPkgIdPackageContent = os
  .route({
    method: 'PUT',
    path: '/app_packages/{appPkgId}/package_content',
    tags: ['app-pkgm'],
    summary: 'Uploads the content of application package.',
    description: 'Uploads the content of application package.',
    successStatus: 202,
    successDescription:
      'The application package has been accepted for uploading, but the processing has not been completed.',
  })
  .input(z.object({ appPkgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
