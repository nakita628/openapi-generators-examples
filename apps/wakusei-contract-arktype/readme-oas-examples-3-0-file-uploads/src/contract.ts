import { oc } from '@orpc/contract'

export const contract = {
  postAnythingImagePng: oc.route({
    method: 'POST',
    path: '/anything/image-png',
    tags: ['image/png'],
    summary: '`image/png` uploads',
    description:
      'Support for a `requestBody` with an `image/png` media type to upload a single image binary.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
  }),
  postAnythingMultipartFormdata: oc.route({
    method: 'POST',
    path: '/anything/multipart-formdata',
    tags: ['multipart/form-data'],
    summary: 'Single file',
    description:
      'Support for a `requestBody` with a `multipart/form-data` media type.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
  }),
  putAnythingMultipartFormdata: oc.route({
    method: 'PUT',
    path: '/anything/multipart-formdata',
    tags: ['multipart/form-data'],
    summary: 'Multiple files',
    description:
      'Support for a `requestBody` with a `multipart/form-data` containing multiple files.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
  }),
}
