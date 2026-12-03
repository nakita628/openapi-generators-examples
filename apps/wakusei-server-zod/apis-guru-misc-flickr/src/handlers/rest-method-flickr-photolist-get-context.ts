import { os } from '@orpc/server'
import * as z from 'zod'
import { ContextPhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotolistGetContext = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photolist.getContext',
    tags: ['Public'],
    description: 'Returns next and previous photos in a photo list',
  })
  .input(
    z.object({
      api_key: z.string(),
      photo_id: z.string().regex(/^[0-9]+$/),
      photolist_id: z.string(),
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
