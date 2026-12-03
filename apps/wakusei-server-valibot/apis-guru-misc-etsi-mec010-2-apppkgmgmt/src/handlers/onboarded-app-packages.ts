import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOnboardedAppPackagesAppDIdAppd = os
  .route({
    method: 'GET',
    path: '/onboarded_app_packages/{appDId}/appd',
    tags: ['app-pkgm'],
    summary:
      'Reads the content of the AppD of on-boarded individual application package resources.',
    description:
      'Reads the content of the AppD of on-boarded individual application package resources.',
    successDescription: 'Content of the AppD is returned.',
  })
  .input(
    v.object({
      appDId: v.string(),
      filter: v.optional(v.string()),
      all_fields: v.optional(v.string()),
      fields: v.optional(v.string()),
      exclude_fields: v.optional(v.string()),
      exclude_default: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOnboardedAppPackagesAppDIdPackageContent = os
  .route({
    method: 'GET',
    path: '/onboarded_app_packages/{appDId}/package_content',
    tags: ['app-pkgm'],
    summary: 'Fetch the onboarded application package content identified by appPkgId or appDId.',
    description:
      'Fetch the onboarded application package content identified by appPkgId or appDId.',
    successDescription:
      'The payload body shall contain a copy of the file representing the AppD or a ZIP file that contains the file or multiple files representing the AppD.',
  })
  .input(v.object({ appDId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOnboardedAppPackagesAppDIdPackageContent = os
  .route({
    method: 'PUT',
    path: '/onboarded_app_packages/{appDId}/package_content',
    tags: ['app-pkgm'],
    summary: 'Uploads the content of application package.',
    description: 'Uploads the content of application package.',
    successStatus: 202,
    successDescription:
      'The application package has been accepted for uploading, but the processing has not been completed.',
  })
  .input(v.object({ appDId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
