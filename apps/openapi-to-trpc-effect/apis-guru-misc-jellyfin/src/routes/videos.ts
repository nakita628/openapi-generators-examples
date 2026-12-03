import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BaseItemDtoQueryResultSchema,
  EncodingContextSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

const t = initTRPC.create()

export const VideosRouter = t.router({
  deleteVideosActiveEncodings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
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
        Schema.Struct({
          ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Item id list. This allows multiple, comma delimited.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdAdditionalParts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdAlternateSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosItemIdSubtitles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The item the subtitle belongs to.',
          }),
          Data: Schema.String.annotate({ description: 'Gets or sets the subtitle data.' }),
          Format: Schema.String.annotate({ description: 'Gets or sets the subtitle format.' }),
          IsForced: Schema.Boolean.annotate({
            description: 'Gets or sets a value indicating whether the subtitle is forced.',
          }),
          Language: Schema.String.annotate({ description: 'Gets or sets the subtitle language.' }),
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
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          index: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The index of the subtitle file.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHlsPlaylistIdStreamM3u8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.annotate({ description: 'The video id.' }),
          playlistId: Schema.String.annotate({ description: 'The playlist id.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.annotate({ description: 'The item id.' }),
          playlistId: Schema.String.annotate({ description: 'The playlist id.' }),
          segmentId: Schema.String.annotate({ description: 'The segment id.' }),
          segmentContainer: Schema.String.annotate({ description: 'The segment container.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHls1PlaylistIdSegmentIdContainer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          playlistId: Schema.String.annotate({ description: 'The playlist id.' }),
          segmentId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The segment id.',
          }),
          container: Schema.String.annotate({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
          static: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The streaming parameters.' }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tag.' }),
          ),
          deviceProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The dlna device profile id to utilize.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          segmentContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The segment container.' }),
          ),
          segmentLength: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The segment lenght.',
            }),
          ),
          minSegments: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The minimum number of segments.',
            }),
          ),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The media version id, if playing an alternate version.',
            }),
          ),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            }),
          ),
          enableAutoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the video stream url.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the audio stream url.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          audioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            }),
          ),
          audioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            }),
          ),
          framerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          copyTimestamps: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
            ).annotate({
              description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed horizontal resolution of the encoded video.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed vertical resolution of the encoded video.',
            }),
          ),
          videoBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            }),
          ),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional.',
            }),
          ),
          maxVideoBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum video bit depth.',
            }),
          ),
          requireAvc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require avc.',
            }),
          ),
          deInterlace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to deinterlace the video.',
            }),
          ),
          requireNonAnamorphic: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require a non anamorphic stream.',
            }),
          ),
          transcodingMaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels to transcode.',
            }),
          ),
          cpuCoreLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit of how many cpu cores to use.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          enableMpegtsM2TsMode: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable the MpegtsM2Ts mode.',
            }),
          ),
          videoCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            }),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify a subtitle codec to encode to.',
            }),
          ),
          transcodeReasons: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding reason.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            }),
          ),
          videoStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            }),
          ),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Optional. The streaming options.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdLiveM3u8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          container: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The audio container.' }),
          ),
          static: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The streaming parameters.' }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tag.' }),
          ),
          deviceProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The dlna device profile id to utilize.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          segmentContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The segment container.' }),
          ),
          segmentLength: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The segment lenght.',
            }),
          ),
          minSegments: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The minimum number of segments.',
            }),
          ),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The media version id, if playing an alternate version.',
            }),
          ),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            }),
          ),
          enableAutoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the video stream url.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the audio stream url.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          audioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            }),
          ),
          audioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            }),
          ),
          framerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          copyTimestamps: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
            ).annotate({
              description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed horizontal resolution of the encoded video.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed vertical resolution of the encoded video.',
            }),
          ),
          videoBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            }),
          ),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional.',
            }),
          ),
          maxVideoBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum video bit depth.',
            }),
          ),
          requireAvc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require avc.',
            }),
          ),
          deInterlace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to deinterlace the video.',
            }),
          ),
          requireNonAnamorphic: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require a non anamorphic stream.',
            }),
          ),
          transcodingMaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels to transcode.',
            }),
          ),
          cpuCoreLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit of how many cpu cores to use.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          enableMpegtsM2TsMode: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable the MpegtsM2Ts mode.',
            }),
          ),
          videoCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            }),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify a subtitle codec to encode to.',
            }),
          ),
          transcodeReasons: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding reason.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            }),
          ),
          videoStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            }),
          ),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Optional. The streaming options.',
            }),
          ),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max width.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max height.',
            }),
          ),
          enableSubtitlesInManifest: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable subtitles in the manifest.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMainM3u8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          static: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The streaming parameters.' }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tag.' }),
          ),
          deviceProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The dlna device profile id to utilize.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          segmentContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The segment container.' }),
          ),
          segmentLength: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The segment length.',
            }),
          ),
          minSegments: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The minimum number of segments.',
            }),
          ),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The media version id, if playing an alternate version.',
            }),
          ),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            }),
          ),
          enableAutoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the video stream url.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the audio stream url.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          audioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            }),
          ),
          audioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            }),
          ),
          framerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          copyTimestamps: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
            ).annotate({
              description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed horizontal resolution of the encoded video.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed vertical resolution of the encoded video.',
            }),
          ),
          videoBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            }),
          ),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional.',
            }),
          ),
          maxVideoBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum video bit depth.',
            }),
          ),
          requireAvc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require avc.',
            }),
          ),
          deInterlace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to deinterlace the video.',
            }),
          ),
          requireNonAnamorphic: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require a non anamorphic stream.',
            }),
          ),
          transcodingMaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels to transcode.',
            }),
          ),
          cpuCoreLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit of how many cpu cores to use.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          enableMpegtsM2TsMode: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable the MpegtsM2Ts mode.',
            }),
          ),
          videoCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            }),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify a subtitle codec to encode to.',
            }),
          ),
          transcodeReasons: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding reason.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            }),
          ),
          videoStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            }),
          ),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Optional. The streaming options.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMasterM3u8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          static: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The streaming parameters.' }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tag.' }),
          ),
          deviceProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The dlna device profile id to utilize.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          segmentContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The segment container.' }),
          ),
          segmentLength: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The segment length.',
            }),
          ),
          minSegments: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The minimum number of segments.',
            }),
          ),
          mediaSourceId: Schema.String.annotate({
            description: 'The media version id, if playing an alternate version.',
          }),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            }),
          ),
          enableAutoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the video stream url.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the audio stream url.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          audioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            }),
          ),
          audioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            }),
          ),
          framerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          copyTimestamps: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
            ).annotate({
              description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed horizontal resolution of the encoded video.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed vertical resolution of the encoded video.',
            }),
          ),
          videoBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            }),
          ),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional.',
            }),
          ),
          maxVideoBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum video bit depth.',
            }),
          ),
          requireAvc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require avc.',
            }),
          ),
          deInterlace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to deinterlace the video.',
            }),
          ),
          requireNonAnamorphic: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require a non anamorphic stream.',
            }),
          ),
          transcodingMaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels to transcode.',
            }),
          ),
          cpuCoreLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit of how many cpu cores to use.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          enableMpegtsM2TsMode: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable the MpegtsM2Ts mode.',
            }),
          ),
          videoCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            }),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify a subtitle codec to encode to.',
            }),
          ),
          transcodeReasons: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding reason.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            }),
          ),
          videoStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            }),
          ),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Optional. The streaming options.',
            }),
          ),
          enableAdaptiveBitrateStreaming: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Enable adaptive bitrate streaming.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdMasterM3u8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          static: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The streaming parameters.' }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tag.' }),
          ),
          deviceProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The dlna device profile id to utilize.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          segmentContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The segment container.' }),
          ),
          segmentLength: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The segment length.',
            }),
          ),
          minSegments: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The minimum number of segments.',
            }),
          ),
          mediaSourceId: Schema.String.annotate({
            description: 'The media version id, if playing an alternate version.',
          }),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            }),
          ),
          enableAutoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the video stream url.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the audio stream url.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          audioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            }),
          ),
          audioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            }),
          ),
          framerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          copyTimestamps: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
            ).annotate({
              description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed horizontal resolution of the encoded video.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed vertical resolution of the encoded video.',
            }),
          ),
          videoBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            }),
          ),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional.',
            }),
          ),
          maxVideoBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum video bit depth.',
            }),
          ),
          requireAvc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require avc.',
            }),
          ),
          deInterlace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to deinterlace the video.',
            }),
          ),
          requireNonAnamorphic: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require a non anamorphic stream.',
            }),
          ),
          transcodingMaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels to transcode.',
            }),
          ),
          cpuCoreLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit of how many cpu cores to use.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          enableMpegtsM2TsMode: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable the MpegtsM2Ts mode.',
            }),
          ),
          videoCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            }),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify a subtitle codec to encode to.',
            }),
          ),
          transcodeReasons: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding reason.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            }),
          ),
          videoStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            }),
          ),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Optional. The streaming options.',
            }),
          ),
          enableAdaptiveBitrateStreaming: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Enable adaptive bitrate streaming.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          container: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
            }),
          ),
          static: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The streaming parameters.' }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tag.' }),
          ),
          deviceProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The dlna device profile id to utilize.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          segmentContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The segment container.' }),
          ),
          segmentLength: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The segment length.',
            }),
          ),
          minSegments: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The minimum number of segments.',
            }),
          ),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The media version id, if playing an alternate version.',
            }),
          ),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            }),
          ),
          enableAutoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the video stream url.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the audio stream url.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          audioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            }),
          ),
          audioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            }),
          ),
          framerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          copyTimestamps: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
            ).annotate({
              description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed horizontal resolution of the encoded video.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed vertical resolution of the encoded video.',
            }),
          ),
          videoBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            }),
          ),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional.',
            }),
          ),
          maxVideoBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum video bit depth.',
            }),
          ),
          requireAvc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require avc.',
            }),
          ),
          deInterlace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to deinterlace the video.',
            }),
          ),
          requireNonAnamorphic: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require a non anamorphic stream.',
            }),
          ),
          transcodingMaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels to transcode.',
            }),
          ),
          cpuCoreLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit of how many cpu cores to use.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          enableMpegtsM2TsMode: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable the MpegtsM2Ts mode.',
            }),
          ),
          videoCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            }),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify a subtitle codec to encode to.',
            }),
          ),
          transcodeReasons: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding reason.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            }),
          ),
          videoStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            }),
          ),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Optional. The streaming options.',
            }),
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
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          container: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
            }),
          ),
          static: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The streaming parameters.' }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tag.' }),
          ),
          deviceProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The dlna device profile id to utilize.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          segmentContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The segment container.' }),
          ),
          segmentLength: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The segment length.',
            }),
          ),
          minSegments: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The minimum number of segments.',
            }),
          ),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The media version id, if playing an alternate version.',
            }),
          ),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            }),
          ),
          enableAutoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the video stream url.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the audio stream url.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          audioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            }),
          ),
          audioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            }),
          ),
          framerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          copyTimestamps: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
            ).annotate({
              description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed horizontal resolution of the encoded video.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed vertical resolution of the encoded video.',
            }),
          ),
          videoBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            }),
          ),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional.',
            }),
          ),
          maxVideoBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum video bit depth.',
            }),
          ),
          requireAvc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require avc.',
            }),
          ),
          deInterlace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to deinterlace the video.',
            }),
          ),
          requireNonAnamorphic: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require a non anamorphic stream.',
            }),
          ),
          transcodingMaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels to transcode.',
            }),
          ),
          cpuCoreLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit of how many cpu cores to use.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          enableMpegtsM2TsMode: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable the MpegtsM2Ts mode.',
            }),
          ),
          videoCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            }),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify a subtitle codec to encode to.',
            }),
          ),
          transcodeReasons: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding reason.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            }),
          ),
          videoStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            }),
          ),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Optional. The streaming options.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          mediaSourceId: Schema.String.annotate({ description: 'The media source id.' }),
          index: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The subtitle stream index.',
          }),
          format: Schema.String.annotate({ description: 'The format of the returned subtitle.' }),
          endPositionTicks: Schema.optionalKey(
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
            ).annotate({ description: 'Optional. The end position of the subtitle in ticks.' }),
          ),
          copyTimestamps: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Optional. Whether to copy the timestamps.' }),
          addVttTimeMap: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Optional. Whether to add a VTT time map.' }),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({ description: 'Optional. The start position of the subtitle in ticks.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          index: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The subtitle stream index.',
          }),
          mediaSourceId: Schema.String.annotate({ description: 'The media source id.' }),
          segmentLength: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The subtitle segment length.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          mediaSourceId: Schema.String.annotate({ description: 'The media source id.' }),
          index: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The subtitle stream index.',
          }),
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
            .annotate({ description: 'Optional. The start position of the subtitle in ticks.' }),
          format: Schema.String.annotate({ description: 'The format of the returned subtitle.' }),
          endPositionTicks: Schema.optionalKey(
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
            ).annotate({ description: 'Optional. The end position of the subtitle in ticks.' }),
          ),
          copyTimestamps: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Optional. Whether to copy the timestamps.' }),
          addVttTimeMap: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Optional. Whether to add a VTT time map.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStreamContainer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          container: Schema.String.annotate({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
          static: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The streaming parameters.' }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tag.' }),
          ),
          deviceProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The dlna device profile id to utilize.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          segmentContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The segment container.' }),
          ),
          segmentLength: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The segment lenght.',
            }),
          ),
          minSegments: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The minimum number of segments.',
            }),
          ),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The media version id, if playing an alternate version.',
            }),
          ),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            }),
          ),
          enableAutoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the video stream url.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the audio stream url.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          audioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            }),
          ),
          audioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            }),
          ),
          framerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          copyTimestamps: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
            ).annotate({
              description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed horizontal resolution of the encoded video.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed vertical resolution of the encoded video.',
            }),
          ),
          videoBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            }),
          ),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional.',
            }),
          ),
          maxVideoBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum video bit depth.',
            }),
          ),
          requireAvc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require avc.',
            }),
          ),
          deInterlace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to deinterlace the video.',
            }),
          ),
          requireNonAnamorphic: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require a non anamporphic stream.',
            }),
          ),
          transcodingMaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels to transcode.',
            }),
          ),
          cpuCoreLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit of how many cpu cores to use.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          enableMpegtsM2TsMode: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable the MpegtsM2Ts mode.',
            }),
          ),
          videoCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            }),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify a subtitle codec to encode to.',
            }),
          ),
          transcodeReasons: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding reason.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            }),
          ),
          videoStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            }),
          ),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Optional. The streaming options.',
            }),
          ),
          stream: Schema.String,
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
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          container: Schema.String.annotate({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
          static: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The streaming parameters.' }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tag.' }),
          ),
          deviceProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The dlna device profile id to utilize.',
            }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          segmentContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The segment container.' }),
          ),
          segmentLength: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The segment lenght.',
            }),
          ),
          minSegments: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The minimum number of segments.',
            }),
          ),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The media version id, if playing an alternate version.',
            }),
          ),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The device id of the client requesting. Used to stop encoding processes when needed.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            }),
          ),
          enableAutoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the video stream url.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to allow copying of the audio stream url.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          audioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            }),
          ),
          audioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            }),
          ),
          framerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          maxFramerate: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({
              description:
                'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            }),
          ),
          copyTimestamps: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
            ).annotate({
              description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed horizontal resolution of the encoded video.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The fixed vertical resolution of the encoded video.',
            }),
          ),
          videoBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            }),
          ),
          subtitleMethod: Schema.optionalKey(SubtitleDeliveryMethodSchema),
          maxRefFrames: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional.',
            }),
          ),
          maxVideoBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum video bit depth.',
            }),
          ),
          requireAvc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require avc.',
            }),
          ),
          deInterlace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to deinterlace the video.',
            }),
          ),
          requireNonAnamorphic: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to require a non anamporphic stream.',
            }),
          ),
          transcodingMaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels to transcode.',
            }),
          ),
          cpuCoreLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit of how many cpu cores to use.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          enableMpegtsM2TsMode: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable the MpegtsM2Ts mode.',
            }),
          ),
          videoCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            }),
          ),
          subtitleCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify a subtitle codec to encode to.',
            }),
          ),
          transcodeReasons: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding reason.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            }),
          ),
          videoStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            }),
          ),
          context: Schema.optionalKey(EncodingContextSchema),
          streamOptions: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Optional. The streaming options.',
            }),
          ),
          stream: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Video ID.' }),
          mediaSourceId: Schema.String.annotate({ description: 'Media Source ID.' }),
          index: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Attachment Index.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
