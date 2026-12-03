import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeviceProfileSchema, LiveStreamResponseSchema, MediaProtocolSchema } from '../components'

export const postLiveStreamsClose = os
  .route({
    method: 'POST',
    path: '/LiveStreams/Close',
    tags: ['MediaInfo'],
    summary: 'Closes a media source.',
    successStatus: 204,
    successDescription: 'Livestream closed.',
  })
  .input(type({ liveStreamId: type('string').describe('The livestream id.') }))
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
      'openToken?': type('string | null').describe('The open token.'),
      'userId?': type('string.uuid | null').describe('The user id.'),
      'playSessionId?': type('string | null').describe('The play session id.'),
      'maxStreamingBitrate?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The maximum streaming bitrate.'),
      ),
      'startTimeTicks?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The start time in ticks.'),
      ),
      'audioStreamIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The audio stream index.'),
      ),
      'subtitleStreamIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The subtitle stream index.'),
      ),
      'maxAudioChannels?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The maximum number of audio channels.'),
      ),
      'itemId?': type('string.uuid | null').describe('The item id.'),
      'enableDirectPlay?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to enable direct play. Default: true.'),
      ),
      'enableDirectStream?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to enable direct stream. Default: true.'),
      ),
      'AudioStreamIndex?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the audio stream index.'),
      'DeviceProfile?': DeviceProfileSchema,
      'DirectPlayProtocols?': type(type(MediaProtocolSchema).array())
        .or('null')
        .describe('Gets or sets the device play protocols.'),
      'EnableDirectPlay?': type('boolean | null').describe(
        'Gets or sets a value indicating whether to enable direct play.',
      ),
      'EnableDirectStream?': type('boolean | null').describe(
        'Gets or sets a value indicating whether to enale direct stream.',
      ),
      'ItemId?': type('string.uuid | null').describe('Gets or sets the item id.'),
      'MaxAudioChannels?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the max audio channels.'),
      'MaxStreamingBitrate?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the max streaming bitrate.'),
      'OpenToken?': type('string | null').describe('Gets or sets the open token.'),
      'PlaySessionId?': type('string | null').describe('Gets or sets the play session id.'),
      'StartTimeTicks?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Gets or sets the start time in ticks.'),
      'SubtitleStreamIndex?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the subtitle stream index.'),
      'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
    }),
  )
  .output(LiveStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
