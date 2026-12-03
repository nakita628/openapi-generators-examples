import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApplicationOutputSchema,
  ApplicationSchema,
  ApplicationSearchSchema,
  DeploymentOutputSchema,
  NameSearchSchema,
} from '../components'

export const postApplications = os
  .route({
    method: 'POST',
    path: '/applications',
    tags: ['applications'],
    summary: 'Create an application',
    deprecated: true,
    successDescription: 'Returns the created application.',
  })
  .input(ApplicationSchema)
  .output(ApplicationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsAppId = os
  .route({
    method: 'GET',
    path: '/applications/{appId}',
    tags: ['applications'],
    summary: 'Retrieve an application',
    deprecated: true,
    successDescription: 'Returns the retrieved application.',
  })
  .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
  .output(ApplicationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationsAppId = os
  .route({
    method: 'PUT',
    path: '/applications/{appId}',
    tags: ['applications'],
    summary: 'Update an application',
    deprecated: true,
    successDescription: 'Returns the updated application.',
  })
  .input(
    v.object({
      appId: v.optional(v.string(), '{{appId}}'),
      name: v.pipe(v.string(), v.description('The name of the app.')),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL by which the app is accessed, this must be URL encoded.'),
        ),
      ),
    }),
  )
  .output(ApplicationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsAppId = os
  .route({
    method: 'DELETE',
    path: '/applications/{appId}',
    tags: ['applications'],
    summary: 'Delete an application',
    deprecated: true,
    successDescription: 'Returns the deleted application.',
  })
  .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
  .output(ApplicationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsAppIdUnpublish = os
  .route({
    method: 'POST',
    path: '/applications/{appId}/unpublish',
    tags: ['applications'],
    summary: 'Unpublish an application',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The app was published successfully.',
  })
  .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsAppIdPublish = os
  .route({
    method: 'POST',
    path: '/applications/{appId}/publish',
    tags: ['applications'],
    summary: 'Publish an application',
    deprecated: true,
    successDescription: 'Returns the deployment object.',
  })
  .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
  .output(DeploymentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsAppIdImport = os
  .route({
    method: 'POST',
    path: '/applications/{appId}/import',
    tags: ['applications'],
    summary: 'Import an app to an existing app 🔒',
    description: 'This endpoint is only available on a business or enterprise license.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Application has been updated.',
  })
  .input(v.object({ appId: v.optional(v.string(), '{{appId}}') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsAppIdExport = os
  .route({
    method: 'POST',
    path: '/applications/{appId}/export',
    tags: ['applications'],
    summary: 'Export an app 🔒',
    description: 'This endpoint is only available on a business or enterprise license.',
    deprecated: true,
    successDescription: 'A gzip tarball containing the app export, encrypted if password provided.',
  })
  .input(
    v.object({
      appId: v.optional(v.string(), '{{appId}}'),
      encryptPassword: v.pipe(
        v.string(),
        v.description('An optional password used to encrypt the export.'),
      ),
      excludeRows: v.pipe(
        v.boolean(),
        v.description('Set whether the internal table rows should be excluded from the export.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsSearch = os
  .route({
    method: 'POST',
    path: '/applications/search',
    tags: ['applications'],
    summary: 'Search for applications',
    description: 'Based on application properties (currently only name) search for applications.',
    deprecated: true,
    successDescription: 'Returns the applications that were found based on the search parameters.',
  })
  .input(NameSearchSchema)
  .output(ApplicationSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
