import { os } from '@orpc/server'
import * as z from 'zod'
import { ContextPhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrFavoritesGetContext = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.favorites.getContext',
    tags: ['Public'],
    description: "Returns next and previous favorites for a photo in a user's favorites",
  })
  .input(
    z.object({
      api_key: z.string(),
      photo_id: z.string().regex(/^[0-9]+$/),
      user_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
      nextphoto: ContextPhotoSchema.exactOptional(),
      prevphoto: ContextPhotoSchema.exactOptional(),
      stat: StatSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
