import { os } from '@orpc/server'
import { type } from 'arktype'
import { PhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotosGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.getInfo',
    tags: ['Public'],
    description: 'Returns a photo',
    successDescription: 'a photo',
  })
  .input(type({ api_key: type('string'), photo_id: type('string').and(/^[0-9]+$/) }))
  .output(type({ 'photo?': PhotoSchema, 'stat?': StatSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
