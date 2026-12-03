import { os } from '@orpc/server'
import { type } from 'arktype'
import { MediaInfoSchema, PageInfoSchema, UserSchema } from '../components'

export const getMedia = os
  .route({
    method: 'GET',
    path: '/media',
    tags: ['media'],
    summary: 'Get media',
    description: 'Returns all media (can be filtered and limited) in a JSON object.',
    successDescription: 'Returned media',
  })
  .input(
    type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'filter?': type(
        "'all' | 'available' | 'partial' | 'allavailable' | 'processing' | 'pending' | 'deleted' | null",
      ),
      'sort?': type("'added' | 'modified' | 'mediaAdded'"),
    }),
  )
  .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaInfoSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaMediaId = os
  .route({
    method: 'DELETE',
    path: '/media/{mediaId}',
    tags: ['media'],
    summary: 'Delete media item',
    description:
      'Removes a media item. The `MANAGE_REQUESTS` permission is required to perform this action.',
    successStatus: 204,
    successDescription: 'Succesfully removed media item',
  })
  .input(type({ mediaId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaMediaIdStatus = os
  .route({
    method: 'POST',
    path: '/media/{mediaId}/{status}',
    tags: ['media'],
    summary: 'Update media status',
    description: "Updates a media item's status and returns the media in JSON format",
    successDescription: 'Returned media',
  })
  .input(
    type({
      mediaId: type('string'),
      status: type("'available' | 'partial' | 'processing' | 'pending' | 'unknown' | 'deleted'"),
      'is4k?': type('boolean'),
    }),
  )
  .output(MediaInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaMediaIdWatchData = os
  .route({
    method: 'GET',
    path: '/media/{mediaId}/watch_data',
    tags: ['media'],
    summary: 'Get watch data',
    description:
      'Returns play count, play duration, and users who have watched the media.\n\nRequires the `ADMIN` permission.\n',
    successDescription: 'Users',
  })
  .input(type({ mediaId: type('string') }))
  .output(
    type({
      'data?': type({
        'playCount7Days?': 'number',
        'playCount30Days?': 'number',
        'playCount?': 'number',
        'users?': type(UserSchema).array(),
      }),
      'data4k?': type({
        'playCount7Days?': 'number',
        'playCount30Days?': 'number',
        'playCount?': 'number',
        'users?': type(UserSchema).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
