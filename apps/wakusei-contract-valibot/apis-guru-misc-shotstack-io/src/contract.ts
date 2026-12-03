import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AssetRenderResponseSchema,
  AssetResponseSchema,
  EditSchema,
  QueuedResponseSchema,
  RenderResponseSchema,
} from './components'

export const contract = {
  getAssetsRenderId: oc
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
    .output(AssetRenderResponseSchema),
  getAssetsId: oc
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
    .output(AssetResponseSchema),
  deleteAssetsId: oc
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
    ),
  postRender: oc
    .route({
      method: 'POST',
      path: '/render',
      tags: ['Edit'],
      summary: 'Render Asset',
      description: 'Queue and render the contents of a timeline as a video, image or audio file.',
      successStatus: 201,
      successDescription: 'The queued render details',
    })
    .input(EditSchema)
    .output(QueuedResponseSchema),
  getRenderId: oc
    .route({
      method: 'GET',
      path: '/render/{id}',
      tags: ['Edit'],
      summary: 'Get Render Status',
      description:
        'Get the rendering status, temporary asset url and details of a render by ID.\n\n**base URL:** https://api.shotstack.io/{version}',
      successDescription: 'The render status details',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    )
    .output(RenderResponseSchema),
}
