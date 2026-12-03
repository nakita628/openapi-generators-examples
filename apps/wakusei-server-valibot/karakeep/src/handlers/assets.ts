import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssetIdSchema, SignedAssetUrlSchema, UploadedAssetSchema } from '../components'

export const postAssets = os
  .route({
    method: 'POST',
    path: '/assets',
    tags: ['Assets'],
    summary: 'Upload a new asset',
    description:
      'Upload a binary file as a new asset. The uploaded asset can then be attached to a bookmark via the POST /bookmarks/{bookmarkId}/assets endpoint.',
    successDescription:
      'The asset was uploaded successfully. Returns metadata about the uploaded asset.',
  })
  .output(UploadedAssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetId = os
  .route({
    method: 'GET',
    path: '/assets/{assetId}',
    tags: ['Assets'],
    summary: 'Get a single asset',
    description:
      "Download an asset's binary content. The response Content-Type header is set based on the asset's MIME type.",
    successDescription:
      "The asset's binary content. The Content-Type header reflects the asset's MIME type (e.g., image/png, application/pdf).",
  })
  .input(v.object({ assetId: AssetIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetIdSignedUrl = os
  .route({
    method: 'GET',
    path: '/assets/{assetId}/signed-url',
    tags: ['Assets'],
    summary: 'Get a signed asset URL',
    description:
      'Generate a temporary signed URL that can be used to download an asset without sending an API key.',
    successDescription: 'A temporary signed URL for downloading the asset and its expiration time.',
  })
  .input(v.object({ assetId: AssetIdSchema }))
  .output(SignedAssetUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
