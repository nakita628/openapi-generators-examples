import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeviceProfileSchema, LiveStreamResponseSchema, MediaProtocolSchema } from '../components'

const t = initTRPC.create()

export const LiveStreamsRouter = t.router({
  postLiveStreamsClose: t.procedure
    .input(v.object({ liveStreamId: v.pipe(v.string(), v.description('The livestream id.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreamsOpen: t.procedure
    .input(
      v.partial(
        v.object({
          openToken: v.pipe(v.nullable(v.string()), v.description('The open token.')),
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The user id.'),
          ),
          playSessionId: v.pipe(v.nullable(v.string()), v.description('The play session id.')),
          maxStreamingBitrate: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum streaming bitrate.'),
          ),
          startTimeTicks: v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('The start time in ticks.'),
          ),
          audioStreamIndex: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The audio stream index.'),
          ),
          subtitleStreamIndex: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The subtitle stream index.'),
          ),
          maxAudioChannels: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum number of audio channels.'),
          ),
          itemId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The item id.'),
          ),
          enableDirectPlay: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to enable direct play. Default: true.'),
          ),
          enableDirectStream: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to enable direct stream. Default: true.'),
          ),
          AudioStreamIndex: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the audio stream index.'),
          ),
          DeviceProfile: DeviceProfileSchema,
          DirectPlayProtocols: v.pipe(
            v.nullable(v.array(MediaProtocolSchema)),
            v.description('Gets or sets the device play protocols.'),
          ),
          EnableDirectPlay: v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether to enable direct play.'),
          ),
          EnableDirectStream: v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether to enale direct stream.'),
          ),
          ItemId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the item id.'),
          ),
          MaxAudioChannels: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the max audio channels.'),
          ),
          MaxStreamingBitrate: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the max streaming bitrate.'),
          ),
          OpenToken: v.pipe(v.nullable(v.string()), v.description('Gets or sets the open token.')),
          PlaySessionId: v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the play session id.'),
          ),
          StartTimeTicks: v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Gets or sets the start time in ticks.'),
          ),
          SubtitleStreamIndex: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the subtitle stream index.'),
          ),
          UserId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the user id.'),
          ),
        }),
      ),
    )
    .output(LiveStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
