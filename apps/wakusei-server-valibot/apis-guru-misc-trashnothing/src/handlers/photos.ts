import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      photo_ids: v.string(),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(v.array(PhotoResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhotosPhotoId = os
  .route({
    method: 'DELETE',
    path: '/photos/{photo_id}',
    tags: ['photos'],
    summary: 'Delete a photo',
    successDescription: 'Photo deleted.',
  })
  .input(v.object({ photo_id: v.string() }))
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
    v.object({
      photo_id: v.string(),
      degrees: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(PhotoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
