import { os } from '@orpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrPhotosSearch = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.search',
    tags: ['Public'],
    description: 'Return a list of photos matching some criteria.',
  })
  .input(
    type({
      api_key: type('string'),
      'text?': type('string'),
      'tags?': type('string'),
      'user_id?': type('string'),
      'min_upload_date?': type('string'),
      'max_upload_date?': type('string'),
      'min_taken_date?': type('string'),
      'max_taken_date?': type('string'),
      'license?': type('string'),
      'sort?': type('string'),
      'privacy_filter?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'bbox?': type('string'),
      'accuracy?': type('string'),
      'safe_search?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'content_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'machine_tags?': type('string'),
      'machine_tag_mode?': type('string'),
      'group_id?': type('string'),
      'contacts?': type('string'),
      'woe_id?': type('string'),
      'place_id?': type('string'),
      'media?': type('string'),
      'has_geo?': type('string'),
      'geo_context?': type('string'),
      'lat?': type('string'),
      'lon?': type('string'),
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius_units?': type('string'),
      'is_commons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'in_gallery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_getty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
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
      'photos?': type(PhotoSchema).array(),
      'total?': 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
