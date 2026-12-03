import { os } from '@orpc/server'
import * as z from 'zod'
import { PhotoResultSchema } from '../components'

export const postPhotos = os
  .route({
    method: 'POST',
    path: '/photos',
    tags: ['photos'],
    summary: 'Create a photo',
    successDescription: 'Photo created.',
  })
  .output(PhotoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhotosMultiple = os
  .route({
    method: 'GET',
    path: '/photos/multiple',
    tags: ['photos'],
    summary: 'Retrieve multiple photos',
    successDescription: 'The photos.',
  })
  .input(
    z.object({
      photo_ids: z.string(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(z.array(PhotoResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhotosPhotoId = os
  .route({
    method: 'DELETE',
    path: '/photos/{photo_id}',
    tags: ['photos'],
    summary: 'Delete a photo',
    successDescription: 'Photo deleted.',
  })
  .input(z.object({ photo_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhotosPhotoIdRotate = os
  .route({
    method: 'POST',
    path: '/photos/{photo_id}/rotate',
    tags: ['photos'],
    summary: 'Rotate a photo',
    successDescription: 'Photo rotated.',
  })
  .input(
    z.object({
      photo_id: z.string(),
      degrees: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(PhotoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
