import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ImageImportContentResponseSchema,
  ImageImportOperationSchema,
  ImageImportsSchema,
  ImportContentDigestListSchema,
  ImportDescriptorSchema,
  ImportDistributionSchema,
  ImportPackageRelationshipSchema,
  ImportPackageSchema,
  ImportSchemaSchema,
  ImportSourceSchema,
} from '../components'

export const getImportsImages = os
  .route({
    method: 'GET',
    path: '/imports/images',
    tags: ['Imports'],
    summary: 'Lists in-progress imports',
    successDescription: 'success',
  })
  .output(ImageImportsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImportsImages = os
  .route({
    method: 'POST',
    path: '/imports/images',
    tags: ['Imports'],
    summary: 'Begin the import of an image analyzed by Syft into the system',
    successDescription: 'success',
  })
  .output(ImageImportOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImportsImagesOperationId = os
  .route({
    method: 'GET',
    path: '/imports/images/{operation_id}',
    tags: ['Imports'],
    summary: 'Get detail on a single import',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImageImportOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImportsImagesOperationId = os
  .route({
    method: 'DELETE',
    path: '/imports/images/{operation_id}',
    tags: ['Imports'],
    summary: 'Invalidate operation ID so it can be garbage collected',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImageImportOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImportsImagesOperationIdDockerfile = os
  .route({
    method: 'GET',
    path: '/imports/images/{operation_id}/dockerfile',
    tags: ['Imports'],
    summary: 'List uploaded dockerfiles',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImportContentDigestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImportsImagesOperationIdDockerfile = os
  .route({
    method: 'POST',
    path: '/imports/images/{operation_id}/dockerfile',
    tags: ['Imports'],
    summary: 'Begin the import of an image analyzed by Syft into the system',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImageImportContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImportsImagesOperationIdImageConfig = os
  .route({
    method: 'GET',
    path: '/imports/images/{operation_id}/image_config',
    tags: ['Imports'],
    summary: 'List uploaded image configs',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImportContentDigestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImportsImagesOperationIdImageConfig = os
  .route({
    method: 'POST',
    path: '/imports/images/{operation_id}/image_config',
    tags: ['Imports'],
    summary: 'Import a docker or OCI image config to associate with the image',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImageImportContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImportsImagesOperationIdManifest = os
  .route({
    method: 'GET',
    path: '/imports/images/{operation_id}/manifest',
    tags: ['Imports'],
    summary: 'List uploaded image manifests',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImportContentDigestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImportsImagesOperationIdManifest = os
  .route({
    method: 'POST',
    path: '/imports/images/{operation_id}/manifest',
    tags: ['Imports'],
    summary: 'Import a docker or OCI distribution manifest to associate with the image',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImageImportContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImportsImagesOperationIdPackages = os
  .route({
    method: 'GET',
    path: '/imports/images/{operation_id}/packages',
    tags: ['Imports'],
    summary: 'List uploaded package manifests',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImportContentDigestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImportsImagesOperationIdPackages = os
  .route({
    method: 'POST',
    path: '/imports/images/{operation_id}/packages',
    tags: ['Imports'],
    summary: 'Begin the import of an image analyzed by Syft into the system',
    successDescription: 'success',
  })
  .input(
    v.object({
      operation_id: v.string(),
      artifactRelationships: v.optional(v.array(ImportPackageRelationshipSchema)),
      artifacts: v.array(ImportPackageSchema),
      descriptor: v.optional(ImportDescriptorSchema),
      distro: ImportDistributionSchema,
      schema: v.optional(ImportSchemaSchema),
      source: ImportSourceSchema,
    }),
  )
  .output(ImageImportContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImportsImagesOperationIdParentManifest = os
  .route({
    method: 'GET',
    path: '/imports/images/{operation_id}/parent_manifest',
    tags: ['Imports'],
    summary: 'List uploaded parent manifests (manifest lists for a tag)',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImportContentDigestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImportsImagesOperationIdParentManifest = os
  .route({
    method: 'POST',
    path: '/imports/images/{operation_id}/parent_manifest',
    tags: ['Imports'],
    summary: 'Import a docker or OCI distribution manifest list to associate with the image',
    successDescription: 'success',
  })
  .input(v.object({ operation_id: v.string() }))
  .output(ImageImportContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
