import { os } from '@orpc/server'
import { type } from 'arktype'
import { ContextPhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotolistGetContext = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photolist.getContext',
    tags: ['Public'],
    description: 'Returns next and previous photos in a photo list',
  })
  .input(
    type({
      api_key: type('string'),
      photo_id: type('string').and(/^[0-9]+$/),
      photolist_id: type('string'),
    }),
  )
  .output(
    type({
      'count?': type({ '_content?': 'string' }),
      'nextphoto?': ContextPhotoSchema,
      'prevphoto?': ContextPhotoSchema,
      'stat?': StatSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
