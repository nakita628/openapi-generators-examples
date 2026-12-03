import { oc } from '@orpc/contract'
import * as z from 'zod'
import { BrowserJsonResponseSchema, InfoResponseSchema, SearchDataSchema } from './components'

export const contract = {
  postApiDeletePic: oc
    .route({
      method: 'POST',
      path: '/api/delete_pic',
      tags: ['FaceCheckAPI'],
      summary: 'Remove an image from a search request',
      successDescription: 'Success',
    })
    .input(z.object({ id_search: z.string().exactOptional(), id_pic: z.string().exactOptional() }))
    .output(BrowserJsonResponseSchema),
  postApiInfo: oc
    .route({
      method: 'POST',
      path: '/api/info',
      tags: ['FaceCheckAPI'],
      summary:
        'Returns remaining search credits, search engine online status, and number of indexed faces',
      successDescription: 'Success',
    })
    .output(InfoResponseSchema),
  postApiSearch: oc
    .route({
      method: 'POST',
      path: '/api/search',
      tags: ['FaceCheckAPI'],
      summary:
        'Submit a search request to the search engine and get back search results that contain URLs and all images in base64/webp format',
      successDescription: 'Success',
    })
    .input(SearchDataSchema)
    .output(BrowserJsonResponseSchema),
  postApiUploadPic: oc
    .route({
      method: 'POST',
      path: '/api/upload_pic',
      tags: ['FaceCheckAPI'],
      summary:
        'Upload 1 to 3 images as multipart/form-data, and get back a search request that contains id_search and 1 to 3 preview thumbnails',
      successDescription: 'Success',
    })
    .output(BrowserJsonResponseSchema),
}
