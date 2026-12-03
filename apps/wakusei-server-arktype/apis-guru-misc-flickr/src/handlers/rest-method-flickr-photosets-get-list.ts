import { os } from '@orpc/server'
import { type } from 'arktype'
import { AlbumSchema } from '../components'

export const getRestMethodFlickrPhotosetsGetList = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photosets.getList',
    tags: ['Public'],
    description: 'Returns the albums belonging to the specified user',
  })
  .input(
    type({
      api_key: type('string'),
      user_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'pages?': 'number',
      'perpage?': 'number',
      'photosets?': type(AlbumSchema).array(),
      'total?': 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
