import { os } from '@orpc/server'

export const postAnythingImagePng = os
  .route({
    method: 'POST',
    path: '/anything/image-png',
    tags: ['image/png'],
    summary: '`image/png` uploads',
    description:
      'Support for a `requestBody` with an `image/png` media type to upload a single image binary.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingMultipartFormdata = os
  .route({
    method: 'POST',
    path: '/anything/multipart-formdata',
    tags: ['multipart/form-data'],
    summary: 'Single file',
    description:
      'Support for a `requestBody` with a `multipart/form-data` media type.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnythingMultipartFormdata = os
  .route({
    method: 'PUT',
    path: '/anything/multipart-formdata',
    tags: ['multipart/form-data'],
    summary: 'Multiple files',
    description:
      'Support for a `requestBody` with a `multipart/form-data` containing multiple files.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
