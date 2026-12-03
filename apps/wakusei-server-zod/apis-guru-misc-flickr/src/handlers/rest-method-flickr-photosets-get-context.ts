import { os } from '@orpc/server'
import * as z from 'zod'
import { ContextPhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotosetsGetContext = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photosets.getContext',
    tags: ['Public'],
    description: 'Returns next and previous photos for a photo in a set',
  })
  .input(
    z.object({
      api_key: z.string(),
      photo_id: z.string().regex(/^[0-9]+$/),
      photoset_id: z
        .string()
        .regex(/^[0-9]+$/)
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
