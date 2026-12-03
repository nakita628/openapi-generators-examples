import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      videoFileIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'videoFileToken?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
