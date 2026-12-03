import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssetSchema, AssetsSchema, PostAssetsSchema } from '../components'

export const getAssets = os
  .route({ method: 'GET', path: '/assets', successDescription: '200 response' })
  .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
  .output(AssetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssets = os
  .route({ method: 'POST', path: '/assets', successDescription: '200 response' })
  .input(PostAssetsSchema)
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetId = os
  .route({ method: 'GET', path: '/assets/{assetId}', successDescription: '200 response' })
  .input(v.object({ assetId: v.string() }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetsAssetId = os
  .route({ method: 'DELETE', path: '/assets/{assetId}', successDescription: '200 response' })
  .input(v.object({ assetId: v.string() }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAssetsAssetId = os
  .route({ method: 'PATCH', path: '/assets/{assetId}', successDescription: '200 response' })
  .input(
    v.object({
      assetId: v.string(),
      content: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
