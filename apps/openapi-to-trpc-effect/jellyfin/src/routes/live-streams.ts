import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { LiveStreamResponseSchema, OpenLiveStreamDtoSchema } from '../components'

const t = initTRPC.create()

export const LiveStreamsRouter = t.router({
  postLiveStreamsClose: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreamsOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          openToken: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          playSessionId: Schema.optionalKey(Schema.String),
          maxStreamingBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          startTimeTicks: Schema.optionalKey(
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
          ),
          audioStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          itemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          enableDirectPlay: Schema.optionalKey(Schema.Boolean),
          enableDirectStream: Schema.optionalKey(Schema.Boolean),
          alwaysBurnInSubtitleWhenTranscoding: Schema.optionalKey(Schema.Boolean),
          body: OpenLiveStreamDtoSchema.annotate({ description: 'Open live stream dto.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveStreamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
