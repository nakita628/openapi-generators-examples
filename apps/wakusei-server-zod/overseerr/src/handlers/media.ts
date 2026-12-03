import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      take: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ examples: [20] }),
        )
        .exactOptional(),
      skip: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ examples: [0] }),
        )
        .exactOptional(),
      filter: z
        .enum(['all', 'available', 'partial', 'allavailable', 'processing', 'pending', 'deleted'])
        .nullable()
        .exactOptional(),
      sort: z.enum(['added', 'modified', 'mediaAdded']).default('added').exactOptional(),
    }),
  )
  .output(
    z.object({
      pageInfo: PageInfoSchema.exactOptional(),
      results: z.array(MediaInfoSchema).exactOptional(),
    }),
  )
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
  .input(z.object({ mediaId: z.string() }))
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
    z.object({
      mediaId: z.string(),
      status: z.enum(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
      is4k: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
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
  .input(z.object({ mediaId: z.string() }))
  .output(
    z.object({
      data: z
        .object({
          playCount7Days: z.number().exactOptional(),
          playCount30Days: z.number().exactOptional(),
          playCount: z.number().exactOptional(),
          users: z.array(UserSchema).exactOptional(),
        })
        .exactOptional(),
      data4k: z
        .object({
          playCount7Days: z.number().exactOptional(),
          playCount30Days: z.number().exactOptional(),
          playCount: z.number().exactOptional(),
          users: z.array(UserSchema).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
