import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      take: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      filter: v.optional(
        v.nullable(
          v.picklist([
            'all',
            'available',
            'partial',
            'allavailable',
            'processing',
            'pending',
            'deleted',
          ]),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['added', 'modified', 'mediaAdded']), 'added')),
    }),
  )
  .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(MediaInfoSchema) })))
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
  .input(v.object({ mediaId: v.string() }))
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
    v.object({
      mediaId: v.string(),
      status: v.picklist(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
      is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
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
  .input(v.object({ mediaId: v.string() }))
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            playCount7Days: v.number(),
            playCount30Days: v.number(),
            playCount: v.number(),
            users: v.array(UserSchema),
          }),
        ),
        data4k: v.partial(
          v.object({
            playCount7Days: v.number(),
            playCount30Days: v.number(),
            playCount: v.number(),
            users: v.array(UserSchema),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
