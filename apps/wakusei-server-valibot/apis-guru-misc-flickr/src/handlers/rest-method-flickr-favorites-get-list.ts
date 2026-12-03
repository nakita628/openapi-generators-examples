import { os } from '@orpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrFavoritesGetList = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.favorites.getList',
    tags: ['Public'],
    description:
      "Returns a list of the user's favorite photos. Only photos which the calling user has permission to see are returned.",
  })
  .input(
    v.object({
      api_key: v.string(),
      user_id: v.string(),
      min_fave_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      max_fave_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
        photos: v.array(PhotoSchema),
        total: v.number(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
