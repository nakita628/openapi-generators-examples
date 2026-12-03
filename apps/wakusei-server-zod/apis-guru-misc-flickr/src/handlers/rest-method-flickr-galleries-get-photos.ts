import { os } from '@orpc/server'
import * as z from 'zod'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrGalleriesGetPhotos = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.galleries.getPhotos',
    tags: ['Public'],
    description: 'Returns a list of photos in a gallery.',
  })
  .input(z.object({ api_key: z.string(), gallery_id: z.string() }))
  .output(z.object({ photos: z.array(PhotoSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
