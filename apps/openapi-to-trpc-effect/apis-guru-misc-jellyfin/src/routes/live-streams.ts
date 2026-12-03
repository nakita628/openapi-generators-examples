import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { DeviceProfileSchema, LiveStreamResponseSchema, MediaProtocolSchema } from '../components'

const t = initTRPC.create()

export const LiveStreamsRouter = t.router({
  postLiveStreamsClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          liveStreamId: Schema.String.annotate({ description: 'The livestream id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreamsOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          openToken: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The open token.' }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The user id.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          maxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum streaming bitrate.',
            }),
          ),
          startTimeTicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'The start time in ticks.' }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The audio stream index.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The subtitle stream index.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum number of audio channels.',
            }),
          ),
          itemId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The item id.',
            }),
          ),
          enableDirectPlay: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to enable direct play. Default: true.',
            }),
          ),
          enableDirectStream: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to enable direct stream. Default: true.',
            }),
          ),
          AudioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the audio stream index.',
            }),
          ),
          DeviceProfile: Schema.optionalKey(DeviceProfileSchema),
          DirectPlayProtocols: Schema.optionalKey(
            Schema.NullOr(Schema.Array(MediaProtocolSchema)).annotate({
              description: 'Gets or sets the device play protocols.',
            }),
          ),
          EnableDirectPlay: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether to enable direct play.',
            }),
          ),
          EnableDirectStream: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether to enale direct stream.',
            }),
          ),
          ItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the item id.',
            }),
          ),
          MaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the max audio channels.',
            }),
          ),
          MaxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the max streaming bitrate.',
            }),
          ),
          OpenToken: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the open token.' }),
          ),
          PlaySessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the play session id.',
            }),
          ),
          StartTimeTicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'Gets or sets the start time in ticks.' }),
          ),
          SubtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the subtitle stream index.',
            }),
          ),
          UserId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the user id.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveStreamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
