import { os } from '@orpc/server'
import * as v from 'valibot'
import { ContextPhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotosetsGetContext = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photosets.getContext',
    tags: ['Public'],
    description: 'Returns next and previous photos for a photo in a set',
  })
  .input(
    v.object({
      api_key: v.string(),
      photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      photoset_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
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
