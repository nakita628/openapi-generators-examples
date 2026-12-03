import { os } from '@orpc/server'
import { type } from 'arktype'
import { ContextPhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrFavoritesGetContext = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.favorites.getContext',
    tags: ['Public'],
    description: "Returns next and previous favorites for a photo in a user's favorites",
  })
  .input(
    type({
      api_key: type('string'),
      photo_id: type('string').and(/^[0-9]+$/),
      'user_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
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
