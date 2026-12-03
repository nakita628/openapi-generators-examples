import { os } from '@orpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrPhotosetsGetPhotos = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photosets.getPhotos',
    tags: ['Public'],
    description: 'Returns a list of photos in an album.',
  })
  .input(v.object({ api_key: v.string(), photoset_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
  .output(v.partial(v.object({ photoset: v.array(PhotoSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
