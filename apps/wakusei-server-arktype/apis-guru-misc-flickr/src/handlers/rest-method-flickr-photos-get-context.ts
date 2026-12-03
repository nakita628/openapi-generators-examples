import { os } from '@orpc/server'
import { type } from 'arktype'
import { ContextPhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotosGetContext = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.getContext',
    tags: ['Public'],
    description: 'Returns next and previous photos for a photo in a photostream',
  })
  .input(type({ api_key: type('string'), photo_id: type('string').and(/^[0-9]+$/) }))
  .output(
    type({
      'count?': type({ '_content?': 'string' }),
      'nextphoto?': ContextPhotoSchema,
      'prevphoto?': ContextPhotoSchema,
      'stat?': StatSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
