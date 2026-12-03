import { os } from '@orpc/server'
import * as z from 'zod'
import { AlbumSchema } from '../components'

export const getRestMethodFlickrPhotosetsGetList = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photosets.getList',
    tags: ['Public'],
    description: 'Returns the albums belonging to the specified user',
  })
  .input(
    z.object({
      api_key: z.string(),
      user_id: z.string(),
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
      photosets: z.array(AlbumSchema).exactOptional(),
      total: z.number().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
