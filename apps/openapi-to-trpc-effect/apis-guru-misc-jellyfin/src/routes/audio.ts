import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { EncodingContextSchema, SubtitleDeliveryMethodSchema } from '../components'

const t = initTRPC.create()

export const AudioRouter = t.router({
  getAudioItemIdHlsSegmentIdStreamAac: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.annotate({ description: 'The item id.' }),
          segmentId: Schema.String.annotate({ description: 'The segment id.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdHlsSegmentIdStreamMp3: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.annotate({ description: 'The item id.' }),
          segmentId: Schema.String.annotate({ description: 'The segment id.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdHls1PlaylistIdSegmentIdContainer: t.procedure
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
          maxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum streaming bitrate.',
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
  getAudioItemIdMainM3u8: t.procedure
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
          maxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum streaming bitrate.',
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
  getAudioItemIdMasterM3u8: t.procedure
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
          maxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum streaming bitrate.',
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
  headAudioItemIdMasterM3u8: t.procedure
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
          maxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum streaming bitrate.',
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
  getAudioItemIdStream: t.procedure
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
  headAudioItemIdStream: t.procedure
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
  getAudioItemIdStreamContainer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          container: Schema.String.annotate({ description: 'The audio container.' }),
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
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          container: Schema.String.annotate({ description: 'The audio container.' }),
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdUniversal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          container: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Optional. The audio container.',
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
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. The user id.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The audio codec to transcode to.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels.',
            }),
          ),
          transcodingAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The number of how many audio channels to transcode to.',
            }),
          ),
          maxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum streaming bitrate.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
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
          transcodingContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The container to transcode to.',
            }),
          ),
          transcodingProtocol: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding protocol.',
            }),
          ),
          maxAudioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio sample rate.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          enableRemoteMedia: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable remote media.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          enableRedirection: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to enable redirection. Defaults to true.' }),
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
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          container: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Optional. The audio container.',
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
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. The user id.',
            }),
          ),
          audioCodec: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The audio codec to transcode to.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of audio channels.',
            }),
          ),
          transcodingAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The number of how many audio channels to transcode to.',
            }),
          ),
          maxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum streaming bitrate.',
            }),
          ),
          audioBitRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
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
          transcodingContainer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The container to transcode to.',
            }),
          ),
          transcodingProtocol: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The transcoding protocol.',
            }),
          ),
          maxAudioSampleRate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio sample rate.',
            }),
          ),
          maxAudioBitDepth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum audio bit depth.',
            }),
          ),
          enableRemoteMedia: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Whether to enable remote media.',
            }),
          ),
          breakOnNonKeyFrames: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Optional. Whether to break on non key frames.',
            }),
          ),
          enableRedirection: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to enable redirection. Defaults to true.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
