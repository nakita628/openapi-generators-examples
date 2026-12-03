import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EncodingContextSchema,
  LyricDtoSchema,
  MediaStreamProtocolSchema,
  RemoteLyricInfoDtoSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

const t = initTRPC.create()

export const AudioRouter = t.router({
  getAudioItemIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          container: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          static: Schema.optionalKey(Schema.Boolean),
          params: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          deviceProfileId: Schema.optionalKey(Schema.String),
          playSessionId: Schema.optionalKey(Schema.String),
          segmentContainer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          segmentLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minSegments: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          mediaSourceId: Schema.optionalKey(Schema.String),
          deviceId: Schema.optionalKey(Schema.String),
          audioCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          enableAutoStreamCopy: Schema.optionalKey(Schema.Boolean),
          allowVideoStreamCopy: Schema.optionalKey(Schema.Boolean),
          allowAudioStreamCopy: Schema.optionalKey(Schema.Boolean),
          audioSampleRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          profile: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String.check(Schema.isPattern(/-?[0-9]+(?:\.[0-9]+)?/))),
          framerate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          copyTimestamps: Schema.optionalKey(Schema.Boolean),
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
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          videoBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxVideoBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          requireAvc: Schema.optionalKey(Schema.Boolean),
          deInterlace: Schema.optionalKey(Schema.Boolean),
          requireNonAnamorphic: Schema.optionalKey(Schema.Boolean),
          transcodingMaxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cpuCoreLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          liveStreamId: Schema.optionalKey(Schema.String),
          enableMpegtsM2TsMode: Schema.optionalKey(Schema.Boolean),
          videoCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          transcodeReasons: Schema.optionalKey(Schema.String),
          audioStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          videoStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
          ),
          enableAudioVbrEncoding: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          container: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          static: Schema.optionalKey(Schema.Boolean),
          params: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          deviceProfileId: Schema.optionalKey(Schema.String),
          playSessionId: Schema.optionalKey(Schema.String),
          segmentContainer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          segmentLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minSegments: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          mediaSourceId: Schema.optionalKey(Schema.String),
          deviceId: Schema.optionalKey(Schema.String),
          audioCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          enableAutoStreamCopy: Schema.optionalKey(Schema.Boolean),
          allowVideoStreamCopy: Schema.optionalKey(Schema.Boolean),
          allowAudioStreamCopy: Schema.optionalKey(Schema.Boolean),
          audioSampleRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          profile: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String.check(Schema.isPattern(/-?[0-9]+(?:\.[0-9]+)?/))),
          framerate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          copyTimestamps: Schema.optionalKey(Schema.Boolean),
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
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          videoBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxVideoBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          requireAvc: Schema.optionalKey(Schema.Boolean),
          deInterlace: Schema.optionalKey(Schema.Boolean),
          requireNonAnamorphic: Schema.optionalKey(Schema.Boolean),
          transcodingMaxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cpuCoreLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          liveStreamId: Schema.optionalKey(Schema.String),
          enableMpegtsM2TsMode: Schema.optionalKey(Schema.Boolean),
          videoCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          transcodeReasons: Schema.optionalKey(Schema.String),
          audioStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          videoStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
          ),
          enableAudioVbrEncoding: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdStreamContainer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          container: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          static: Schema.optionalKey(Schema.Boolean),
          params: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          deviceProfileId: Schema.optionalKey(Schema.String),
          playSessionId: Schema.optionalKey(Schema.String),
          segmentContainer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          segmentLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minSegments: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          mediaSourceId: Schema.optionalKey(Schema.String),
          deviceId: Schema.optionalKey(Schema.String),
          audioCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          enableAutoStreamCopy: Schema.optionalKey(Schema.Boolean),
          allowVideoStreamCopy: Schema.optionalKey(Schema.Boolean),
          allowAudioStreamCopy: Schema.optionalKey(Schema.Boolean),
          audioSampleRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          profile: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String.check(Schema.isPattern(/-?[0-9]+(?:\.[0-9]+)?/))),
          framerate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          copyTimestamps: Schema.optionalKey(Schema.Boolean),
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
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          videoBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxVideoBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          requireAvc: Schema.optionalKey(Schema.Boolean),
          deInterlace: Schema.optionalKey(Schema.Boolean),
          requireNonAnamorphic: Schema.optionalKey(Schema.Boolean),
          transcodingMaxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cpuCoreLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          liveStreamId: Schema.optionalKey(Schema.String),
          enableMpegtsM2TsMode: Schema.optionalKey(Schema.Boolean),
          videoCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          transcodeReasons: Schema.optionalKey(Schema.String),
          audioStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          videoStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
          ),
          enableAudioVbrEncoding: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdStreamContainer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          container: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          static: Schema.optionalKey(Schema.Boolean),
          params: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          deviceProfileId: Schema.optionalKey(Schema.String),
          playSessionId: Schema.optionalKey(Schema.String),
          segmentContainer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          segmentLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minSegments: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          mediaSourceId: Schema.optionalKey(Schema.String),
          deviceId: Schema.optionalKey(Schema.String),
          audioCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          enableAutoStreamCopy: Schema.optionalKey(Schema.Boolean),
          allowVideoStreamCopy: Schema.optionalKey(Schema.Boolean),
          allowAudioStreamCopy: Schema.optionalKey(Schema.Boolean),
          audioSampleRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          profile: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String.check(Schema.isPattern(/-?[0-9]+(?:\.[0-9]+)?/))),
          framerate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          copyTimestamps: Schema.optionalKey(Schema.Boolean),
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
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          videoBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxVideoBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          requireAvc: Schema.optionalKey(Schema.Boolean),
          deInterlace: Schema.optionalKey(Schema.Boolean),
          requireNonAnamorphic: Schema.optionalKey(Schema.Boolean),
          transcodingMaxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cpuCoreLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          liveStreamId: Schema.optionalKey(Schema.String),
          enableMpegtsM2TsMode: Schema.optionalKey(Schema.Boolean),
          videoCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          transcodeReasons: Schema.optionalKey(Schema.String),
          audioStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          videoStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
          ),
          enableAudioVbrEncoding: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdLyrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(LyricDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudioItemIdLyrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()), fileName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LyricDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudioItemIdLyrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdRemoteSearchLyrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteLyricInfoDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudioItemIdRemoteSearchLyricsLyricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()), lyricId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LyricDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdUniversal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          container: Schema.optionalKey(Schema.Array(Schema.String)),
          mediaSourceId: Schema.optionalKey(Schema.String),
          deviceId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          audioCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          maxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          transcodingAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxStreamingBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
          transcodingContainer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          transcodingProtocol: Schema.optionalKey(MediaStreamProtocolSchema),
          maxAudioSampleRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableRemoteMedia: Schema.optionalKey(Schema.Boolean),
          enableAudioVbrEncoding: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          enableRedirection: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdUniversal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          container: Schema.optionalKey(Schema.Array(Schema.String)),
          mediaSourceId: Schema.optionalKey(Schema.String),
          deviceId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          audioCodec: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          maxAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          transcodingAudioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxStreamingBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audioBitRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
          transcodingContainer: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
          ),
          transcodingProtocol: Schema.optionalKey(MediaStreamProtocolSchema),
          maxAudioSampleRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxAudioBitDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableRemoteMedia: Schema.optionalKey(Schema.Boolean),
          enableAudioVbrEncoding: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          enableRedirection: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
