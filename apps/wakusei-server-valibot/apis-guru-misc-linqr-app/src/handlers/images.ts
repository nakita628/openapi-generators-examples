import { os } from '@orpc/server'
import * as v from 'valibot'
import { ImageMetadataSchema } from '../components'

export const getImages = os
  .route({
    method: 'GET',
    path: '/images',
    tags: ['Image management'],
    summary: 'List all images',
    description:
      'This endpoint allows you to list images hosted in the LinQR storage. If there are no images hosted, an empty array is returned.',
    successDescription: 'Successful Response',
  })
  .output(v.array(ImageMetadataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImages = os
  .route({
    method: 'POST',
    path: '/images',
    tags: ['Image management'],
    summary: 'Upload image',
    description:
      'This endpoint allows you to upload images to LinQR storage. In the response, metadata of the submitted image is sent, including the identifier used by other endpoints from the `Image management` group for image identification.',
    successDescription: 'Successful Response',
  })
  .output(ImageMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesId = os
  .route({
    method: 'GET',
    path: '/images/{id}',
    tags: ['Image management'],
    summary: 'List image',
    description: 'This endpoint allows you to list single image hosted in the LinQR storage.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ id: v.string() }))
  .output(ImageMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImagesId = os
  .route({
    method: 'DELETE',
    path: '/images/{id}',
    tags: ['Image management'],
    summary: 'Delete image',
    description: 'This endpoint allows you to delete images hosted in the LinQR storage.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
