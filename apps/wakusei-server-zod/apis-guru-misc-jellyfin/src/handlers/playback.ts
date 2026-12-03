import { os } from '@orpc/server'
import * as z from 'zod'

export const getPlaybackBitrateTest = os
  .route({
    method: 'GET',
    path: '/Playback/BitrateTest',
    tags: ['MediaInfo'],
    summary: 'Tests the network with a request with the size of the bitrate.',
    successDescription: 'Test buffer returned.',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(102400)
        .meta({ description: 'The bitrate. Defaults to 102400.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
