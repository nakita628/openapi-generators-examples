import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssetSchema, AssetsSchema, PostAssetsSchema } from '../components'

export const getAssets = os
  .route({ method: 'GET', path: '/assets', successDescription: '200 response' })
  .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
  .output(AssetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssets = os
  .route({ method: 'POST', path: '/assets', successDescription: '200 response' })
  .input(PostAssetsSchema)
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetId = os
  .route({ method: 'GET', path: '/assets/{assetId}', successDescription: '200 response' })
  .input(type({ assetId: type('string') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetsAssetId = os
  .route({ method: 'DELETE', path: '/assets/{assetId}', successDescription: '200 response' })
  .input(type({ assetId: type('string') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAssetsAssetId = os
  .route({ method: 'PATCH', path: '/assets/{assetId}', successDescription: '200 response' })
  .input(
    type({
      assetId: type('string'),
      'content?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
