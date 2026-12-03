import { os } from '@orpc/server'
import * as z from 'zod'
import { AssetSchema, AssetsSchema, PostAssetsSchema } from '../components'

export const getAssets = os
  .route({ method: 'GET', path: '/assets', successDescription: '200 response' })
  .input(
    z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
  )
  .output(AssetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssets = os
  .route({ method: 'POST', path: '/assets', successDescription: '200 response' })
  .input(PostAssetsSchema)
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetId = os
  .route({ method: 'GET', path: '/assets/{assetId}', successDescription: '200 response' })
  .input(z.object({ assetId: z.string() }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetsAssetId = os
  .route({ method: 'DELETE', path: '/assets/{assetId}', successDescription: '200 response' })
  .input(z.object({ assetId: z.string() }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAssetsAssetId = os
  .route({ method: 'PATCH', path: '/assets/{assetId}', successDescription: '200 response' })
  .input(
    z.object({
      assetId: z.string(),
      content: z.string().min(1).exactOptional(),
      description: z.string().max(4096).nullable().exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
