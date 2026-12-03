import { os } from '@orpc/server'
import * as v from 'valibot'
import { ContextPhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrFavoritesGetContext = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.favorites.getContext',
    tags: ['Public'],
    description: "Returns next and previous favorites for a photo in a user's favorites",
  })
  .input(
    v.object({
      api_key: v.string(),
      photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      user_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.partial(v.object({ _content: v.string() })),
        nextphoto: ContextPhotoSchema,
        prevphoto: ContextPhotoSchema,
        stat: StatSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
