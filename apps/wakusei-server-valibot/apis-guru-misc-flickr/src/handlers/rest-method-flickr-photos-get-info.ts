import { os } from '@orpc/server'
import * as v from 'valibot'
import { PhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotosGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.getInfo',
    tags: ['Public'],
    description: 'Returns a photo',
    successDescription: 'a photo',
  })
  .input(v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
  .output(v.partial(v.object({ photo: PhotoSchema, stat: StatSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
