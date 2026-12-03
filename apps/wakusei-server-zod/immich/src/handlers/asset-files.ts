import { os } from '@orpc/server'
import * as z from 'zod'
import { AssetFileResponseDtoSchema, AssetFileTypeSchema } from '../components'

export const getAssetFiles = os
  .route({
    method: 'GET',
    path: '/asset-files',
    tags: ['Asset files'],
    summary: 'Search asset files',
    description: 'Returns all matching asset files.',
  })
  .input(
    z.object({
      assetId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      isEdited: z.stringbool().exactOptional(),
      isProgressive: z.stringbool().exactOptional(),
      isTransparent: z.stringbool().exactOptional(),
      type: AssetFileTypeSchema.exactOptional(),
    }),
  )
  .output(z.array(AssetFileResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetFilesId = os
  .route({
    method: 'GET',
    path: '/asset-files/{id}',
    tags: ['Asset files'],
    summary: 'Retrieve an asset file',
    description: 'Returns metadata about a specific asset file.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .output(AssetFileResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetFilesId = os
  .route({
    method: 'DELETE',
    path: '/asset-files/{id}',
    tags: ['Asset files'],
    summary: 'Delete an asset file',
    description: 'Delete a file and remove it from the database.',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetFilesIdDownload = os
  .route({
    method: 'GET',
    path: '/asset-files/{id}/download',
    tags: ['Asset files'],
    summary: 'Download an asset file',
    description: 'Serve the contents of a specific asset file.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
