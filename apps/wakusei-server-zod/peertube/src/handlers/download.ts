import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      videoFileIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      ),
      videoFileToken: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
