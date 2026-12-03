import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      photo_ids: type('string'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type(PhotoResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhotosPhotoId = os
  .route({
    method: 'DELETE',
    path: '/photos/{photo_id}',
    tags: ['photos'],
    summary: 'Delete a photo',
    successDescription: 'Photo deleted.',
  })
  .input(type({ photo_id: type('string') }))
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
    type({
      photo_id: type('string'),
      degrees: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(PhotoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
