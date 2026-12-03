import { os } from '@orpc/server'
import * as z from 'zod'
import { LiveStreamResponseSchema } from '../components'

export const postLiveStreamsClose = os
  .route({
    method: 'POST',
    path: '/LiveStreams/Close',
    tags: ['MediaInfo'],
    summary: 'Closes a media source.',
    successStatus: 204,
    successDescription: 'Livestream closed.',
  })
  .input(z.object({ liveStreamId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveStreamsOpen = os
  .route({
    method: 'POST',
    path: '/LiveStreams/Open',
    tags: ['MediaInfo'],
    summary: 'Opens a media source.',
    successDescription: 'Media source opened.',
  })
  .input(
    z.object({
      openToken: z.string().exactOptional(),
      userId: z.uuid().exactOptional(),
      playSessionId: z.string().exactOptional(),
      maxStreamingBitrate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      audioStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      subtitleStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxAudioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      itemId: z.uuid().exactOptional(),
      enableDirectPlay: z.stringbool().exactOptional(),
      enableDirectStream: z.stringbool().exactOptional(),
      alwaysBurnInSubtitleWhenTranscoding: z.stringbool().exactOptional(),
    }),
  )
  .output(LiveStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
