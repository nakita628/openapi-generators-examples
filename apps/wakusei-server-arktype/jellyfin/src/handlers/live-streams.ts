import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ liveStreamId: type('string') }))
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
    type({
      'openToken?': type('string'),
      'userId?': type('string.uuid'),
      'playSessionId?': type('string'),
      'maxStreamingBitrate?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'startTimeTicks?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'audioStreamIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'subtitleStreamIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxAudioChannels?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'itemId?': type('string.uuid'),
      'enableDirectPlay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableDirectStream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'alwaysBurnInSubtitleWhenTranscoding?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(LiveStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
