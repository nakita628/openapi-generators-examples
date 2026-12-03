import { os } from '@orpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrGalleriesGetPhotos = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.galleries.getPhotos',
    tags: ['Public'],
    description: 'Returns a list of photos in a gallery.',
  })
  .input(v.object({ api_key: v.string(), gallery_id: v.string() }))
  .output(v.partial(v.object({ photos: v.array(PhotoSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
