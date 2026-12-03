import { os } from '@orpc/server'
import * as v from 'valibot'
import { AlbumSchema } from '../components'

export const getRestMethodFlickrPhotosetsGetList = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photosets.getList',
    tags: ['Public'],
    description: 'Returns the albums belonging to the specified user',
  })
  .input(
    v.object({
      api_key: v.string(),
      user_id: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        page: v.number(),
        pages: v.number(),
        perpage: v.number(),
        photosets: v.array(AlbumSchema),
        total: v.number(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
