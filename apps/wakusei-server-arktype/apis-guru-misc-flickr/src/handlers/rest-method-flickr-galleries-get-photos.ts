import { os } from '@orpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrGalleriesGetPhotos = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.galleries.getPhotos',
    tags: ['Public'],
    description: 'Returns a list of photos in a gallery.',
  })
  .input(type({ api_key: type('string'), gallery_id: type('string') }))
  .output(type({ 'photos?': type(PhotoSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
