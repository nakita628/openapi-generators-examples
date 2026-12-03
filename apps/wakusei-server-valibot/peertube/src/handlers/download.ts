import { os } from '@orpc/server'
import * as v from 'valibot'
import { IdSchema, ShortUUIDSchema, UUIDv4Schema } from '../components'

export const getDownloadVideosGenerateVideoIdOrUUID = os
  .route({
    method: 'GET',
    path: '/download/videos/generate/{videoIdOrUUID}',
    tags: ['Video Download'],
    summary: 'Download video file',
    description:
      'Generate a mp4 container that contains at most 1 video stream and at most 1 audio stream. Mainly used to merge the HLS audio only video file and the HLS video only resolution file.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      videoFileIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      videoFileToken: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
