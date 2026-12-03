import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssetRenderResponseSchema, AssetResponseSchema } from '../components'

export const getAssetsRenderId = os
  .route({
    method: 'GET',
    path: '/assets/render/{id}',
    tags: ['Serve'],
    summary: 'Get Asset by Render ID',
    description:
      'A render may generate more than one file, such as a video, thumbnail and poster image. When the assets are created the only known id is the render id returned by the original [render request](#render-video), status  request or webhook. This endpoint lets you look up one or more assets by the render id.\n\n**base URL:** https://api.shotstack.io/serve/{version}',
    successDescription: 'Get one or more assets by render id',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      ),
    }),
  )
  .output(AssetRenderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsId = os
  .route({
    method: 'GET',
    path: '/assets/{id}',
    tags: ['Serve'],
    summary: 'Get Asset',
    description:
      'The Serve API is used to interact with, and delete hosted assets including videos, images, audio files,  thumbnails and poster images. Use this endpoint to fetch an asset by asset id. Note that an asset id is unique for each asset and different from the render id.\n\n**base URL:** https://api.shotstack.io/serve/{version}',
    successDescription: 'Get asset by asset id',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      ),
    }),
  )
  .output(AssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetsId = os
  .route({
    method: 'DELETE',
    path: '/assets/{id}',
    tags: ['Serve'],
    summary: 'Delete Asset',
    description:
      'Delete an asset by its asset id. If a render creates multiple assets, such as thumbnail and poster images, each asset must be deleted individually by the asset id.\n\n**base URL:** https://api.shotstack.io/serve/{version}',
    successStatus: 204,
    successDescription: 'An empty response signifying the asset has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
