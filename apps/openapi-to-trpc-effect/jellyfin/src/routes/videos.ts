import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BaseItemDtoQueryResultSchema,
  EncodingContextSchema,
  SubtitleDeliveryMethodSchema,
  UploadSubtitleDtoSchema,
} from '../components'

const t = initTRPC.create()

export const VideosRouter = t.router({
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          index: Schema.Number.check(Schema.isInt32()),
          mediaSourceId: Schema.String,
          segmentLength: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosItemIdSubtitles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          body: UploadSubtitleDtoSchema.annotate({ description: 'Upload subtitles dto.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdSubtitlesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          index: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexRouteStartPositionTicksStreamRouteFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            routeItemId: Schema.String.check(Schema.isUUID()),
            routeMediaSourceId: Schema.String,
            routeIndex: Schema.Number.check(Schema.isInt32()),
            routeStartPositionTicks: Schema.Union([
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
            routeFormat: Schema.String,
            itemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
            mediaSourceId: Schema.optionalKey(Schema.String),
            index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            startPositionTicks: Schema.optionalKey(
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
            format: Schema.optionalKey(Schema.String),
            endPositionTicks: Schema.optionalKey(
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
            copyTimestamps: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            addVttTimeMap: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexStreamRouteFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          routeItemId: Schema.String.check(Schema.isUUID()),
          routeMediaSourceId: Schema.String,
          routeIndex: Schema.Number.check(Schema.isInt32()),
          routeFormat: Schema.String,
          itemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          mediaSourceId: Schema.optionalKey(Schema.String),
          index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          format: Schema.optionalKey(Schema.String),
          endPositionTicks: Schema.optionalKey(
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
          copyTimestamps: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addVttTimeMap: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          startPositionTicks: Schema.Union([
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdTrickplayWidthIndexJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          width: Schema.Number.check(Schema.isInt32()),
          index: Schema.Number.check(Schema.isInt32()),
          mediaSourceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdTrickplayWidthTilesM3u8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          width: Schema.Number.check(Schema.isInt32()),
          mediaSourceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.String.check(Schema.isUUID()),
          mediaSourceId: Schema.String,
          index: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdAdditionalParts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdAlternateSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStream: t.procedure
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
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
  headVideosItemIdStream: t.procedure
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
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
  getVideosItemIdStreamContainer: t.procedure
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
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
  headVideosItemIdStreamContainer: t.procedure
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
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
  postVideosMergeVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.Array(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
