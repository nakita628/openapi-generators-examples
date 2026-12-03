import { os } from '@orpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrPhotosetsGetPhotos = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photosets.getPhotos',
    tags: ['Public'],
    description: 'Returns a list of photos in an album.',
  })
  .input(type({ api_key: type('string'), photoset_id: type('string').and(/^[0-9]+$/) }))
  .output(type({ 'photoset?': type(PhotoSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
