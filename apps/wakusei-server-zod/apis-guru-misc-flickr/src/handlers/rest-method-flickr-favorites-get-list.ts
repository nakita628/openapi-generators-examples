import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      api_key: z.string(),
      user_id: z.string(),
      min_fave_date: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      max_fave_date: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      page: z.number().exactOptional(),
      pages: z.number().exactOptional(),
      perpage: z.number().exactOptional(),
      photos: z.array(PhotoSchema).exactOptional(),
      total: z.number().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
