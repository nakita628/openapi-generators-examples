import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  EncodingContextSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

const t = initTRPC.create()

export const VideosRouter = t.router({
  deleteVideosActiveEncodings: t.procedure
    .input(
      z.object({
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosMergeVersions: t.procedure
    .input(
      z.object({
        ids: z
          .array(z.uuid())
          .meta({ description: 'Item id list. This allows multiple, comma delimited.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdAdditionalParts: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdAlternateSources: t.procedure
    .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosItemIdSubtitles: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item the subtitle belongs to.' }),
        Data: z.string().meta({ description: 'Gets or sets the subtitle data.' }),
        Format: z.string().meta({ description: 'Gets or sets the subtitle format.' }),
        IsForced: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether the subtitle is forced.' }),
        Language: z.string().meta({ description: 'Gets or sets the subtitle language.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdSubtitlesIndex: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        index: z.int32().meta({ description: 'The index of the subtitle file.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHlsPlaylistIdStreamM3u8: t.procedure
    .input(
      z.object({
        itemId: z.string().meta({ description: 'The video id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainer: t.procedure
    .input(
      z.object({
        itemId: z.string().meta({ description: 'The item id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        segmentId: z.string().meta({ description: 'The segment id.' }),
        segmentContainer: z.string().meta({ description: 'The segment container.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHls1PlaylistIdSegmentIdContainer: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        segmentId: z.int32().meta({ description: 'The segment id.' }),
        container: z
          .string()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
        static: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          })
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .int32()
          .nullable()
          .meta({ description: 'The segment lenght.' })
          .exactOptional(),
        minSegments: z
          .int32()
          .nullable()
          .meta({ description: 'The minimum number of segments.' })
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          })
          .exactOptional(),
        allowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' })
          .exactOptional(),
        allowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' })
          .exactOptional(),
        breakOnNonKeyFrames: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        audioSampleRate: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' })
          .exactOptional(),
        maxAudioBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' })
          .exactOptional(),
        audioBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        audioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        maxFramerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' })
          .exactOptional(),
        videoBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          })
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().nullable().meta({ description: 'Optional.' }).exactOptional(),
        maxVideoBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' })
          .exactOptional(),
        requireAvc: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require avc.' })
          .exactOptional(),
        deInterlace: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' })
          .exactOptional(),
        requireNonAnamorphic: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' })
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' })
          .exactOptional(),
        cpuCoreLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' })
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          })
          .exactOptional(),
        videoStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          })
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdLiveM3u8: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .nullable()
          .meta({ description: 'The audio container.' })
          .exactOptional(),
        static: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          })
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .int32()
          .nullable()
          .meta({ description: 'The segment lenght.' })
          .exactOptional(),
        minSegments: z
          .int32()
          .nullable()
          .meta({ description: 'The minimum number of segments.' })
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          })
          .exactOptional(),
        allowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' })
          .exactOptional(),
        allowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' })
          .exactOptional(),
        breakOnNonKeyFrames: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        audioSampleRate: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' })
          .exactOptional(),
        maxAudioBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' })
          .exactOptional(),
        audioBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        audioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        maxFramerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' })
          .exactOptional(),
        videoBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          })
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().nullable().meta({ description: 'Optional.' }).exactOptional(),
        maxVideoBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' })
          .exactOptional(),
        requireAvc: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require avc.' })
          .exactOptional(),
        deInterlace: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' })
          .exactOptional(),
        requireNonAnamorphic: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' })
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' })
          .exactOptional(),
        cpuCoreLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' })
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          })
          .exactOptional(),
        videoStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          })
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' })
          .exactOptional(),
        maxWidth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max width.' })
          .exactOptional(),
        maxHeight: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max height.' })
          .exactOptional(),
        enableSubtitlesInManifest: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable subtitles in the manifest.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMainM3u8: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        static: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          })
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .int32()
          .nullable()
          .meta({ description: 'The segment length.' })
          .exactOptional(),
        minSegments: z
          .int32()
          .nullable()
          .meta({ description: 'The minimum number of segments.' })
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          })
          .exactOptional(),
        allowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' })
          .exactOptional(),
        allowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' })
          .exactOptional(),
        breakOnNonKeyFrames: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        audioSampleRate: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' })
          .exactOptional(),
        maxAudioBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' })
          .exactOptional(),
        audioBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        audioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        maxFramerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' })
          .exactOptional(),
        videoBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          })
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().nullable().meta({ description: 'Optional.' }).exactOptional(),
        maxVideoBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' })
          .exactOptional(),
        requireAvc: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require avc.' })
          .exactOptional(),
        deInterlace: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' })
          .exactOptional(),
        requireNonAnamorphic: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' })
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' })
          .exactOptional(),
        cpuCoreLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' })
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          })
          .exactOptional(),
        videoStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          })
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMasterM3u8: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        static: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          })
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .int32()
          .nullable()
          .meta({ description: 'The segment length.' })
          .exactOptional(),
        minSegments: z
          .int32()
          .nullable()
          .meta({ description: 'The minimum number of segments.' })
          .exactOptional(),
        mediaSourceId: z
          .string()
          .meta({ description: 'The media version id, if playing an alternate version.' }),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          })
          .exactOptional(),
        allowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' })
          .exactOptional(),
        allowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' })
          .exactOptional(),
        breakOnNonKeyFrames: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        audioSampleRate: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' })
          .exactOptional(),
        maxAudioBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' })
          .exactOptional(),
        audioBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        audioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        maxFramerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' })
          .exactOptional(),
        videoBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          })
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().nullable().meta({ description: 'Optional.' }).exactOptional(),
        maxVideoBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' })
          .exactOptional(),
        requireAvc: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require avc.' })
          .exactOptional(),
        deInterlace: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' })
          .exactOptional(),
        requireNonAnamorphic: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' })
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' })
          .exactOptional(),
        cpuCoreLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' })
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          })
          .exactOptional(),
        videoStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          })
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' })
          .exactOptional(),
        enableAdaptiveBitrateStreaming: z
          .boolean()
          .default(true)
          .meta({ description: 'Enable adaptive bitrate streaming.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdMasterM3u8: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        static: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          })
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .int32()
          .nullable()
          .meta({ description: 'The segment length.' })
          .exactOptional(),
        minSegments: z
          .int32()
          .nullable()
          .meta({ description: 'The minimum number of segments.' })
          .exactOptional(),
        mediaSourceId: z
          .string()
          .meta({ description: 'The media version id, if playing an alternate version.' }),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          })
          .exactOptional(),
        allowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' })
          .exactOptional(),
        allowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' })
          .exactOptional(),
        breakOnNonKeyFrames: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        audioSampleRate: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' })
          .exactOptional(),
        maxAudioBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' })
          .exactOptional(),
        audioBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        audioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        maxFramerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' })
          .exactOptional(),
        videoBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          })
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().nullable().meta({ description: 'Optional.' }).exactOptional(),
        maxVideoBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' })
          .exactOptional(),
        requireAvc: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require avc.' })
          .exactOptional(),
        deInterlace: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' })
          .exactOptional(),
        requireNonAnamorphic: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' })
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' })
          .exactOptional(),
        cpuCoreLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' })
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          })
          .exactOptional(),
        videoStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          })
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' })
          .exactOptional(),
        enableAdaptiveBitrateStreaming: z
          .boolean()
          .default(true)
          .meta({ description: 'Enable adaptive bitrate streaming.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStream: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .nullable()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          })
          .exactOptional(),
        static: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          })
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .int32()
          .nullable()
          .meta({ description: 'The segment length.' })
          .exactOptional(),
        minSegments: z
          .int32()
          .nullable()
          .meta({ description: 'The minimum number of segments.' })
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          })
          .exactOptional(),
        allowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' })
          .exactOptional(),
        allowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' })
          .exactOptional(),
        breakOnNonKeyFrames: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        audioSampleRate: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' })
          .exactOptional(),
        maxAudioBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' })
          .exactOptional(),
        audioBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        audioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        maxFramerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' })
          .exactOptional(),
        videoBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          })
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().nullable().meta({ description: 'Optional.' }).exactOptional(),
        maxVideoBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' })
          .exactOptional(),
        requireAvc: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require avc.' })
          .exactOptional(),
        deInterlace: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' })
          .exactOptional(),
        requireNonAnamorphic: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' })
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' })
          .exactOptional(),
        cpuCoreLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' })
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          })
          .exactOptional(),
        videoStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          })
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdStream: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .nullable()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          })
          .exactOptional(),
        static: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          })
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .int32()
          .nullable()
          .meta({ description: 'The segment length.' })
          .exactOptional(),
        minSegments: z
          .int32()
          .nullable()
          .meta({ description: 'The minimum number of segments.' })
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          })
          .exactOptional(),
        allowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' })
          .exactOptional(),
        allowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' })
          .exactOptional(),
        breakOnNonKeyFrames: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        audioSampleRate: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' })
          .exactOptional(),
        maxAudioBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' })
          .exactOptional(),
        audioBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        audioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        maxFramerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' })
          .exactOptional(),
        videoBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          })
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().nullable().meta({ description: 'Optional.' }).exactOptional(),
        maxVideoBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' })
          .exactOptional(),
        requireAvc: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require avc.' })
          .exactOptional(),
        deInterlace: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' })
          .exactOptional(),
        requireNonAnamorphic: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamorphic stream.' })
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' })
          .exactOptional(),
        cpuCoreLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' })
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          })
          .exactOptional(),
        videoStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          })
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormat: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        mediaSourceId: z.string().meta({ description: 'The media source id.' }),
        index: z.int32().meta({ description: 'The subtitle stream index.' }),
        format: z.string().meta({ description: 'The format of the returned subtitle.' }),
        endPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Optional. The end position of the subtitle in ticks.' })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .default(false)
          .meta({ description: 'Optional. Whether to copy the timestamps.' })
          .exactOptional(),
        addVttTimeMap: z
          .boolean()
          .default(false)
          .meta({ description: 'Optional. Whether to add a VTT time map.' })
          .exactOptional(),
        startPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Optional. The start position of the subtitle in ticks.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        index: z.int32().meta({ description: 'The subtitle stream index.' }),
        mediaSourceId: z.string().meta({ description: 'The media source id.' }),
        segmentLength: z.int32().meta({ description: 'The subtitle segment length.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormat: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        mediaSourceId: z.string().meta({ description: 'The media source id.' }),
        index: z.int32().meta({ description: 'The subtitle stream index.' }),
        startPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Optional. The start position of the subtitle in ticks.' }),
        format: z.string().meta({ description: 'The format of the returned subtitle.' }),
        endPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Optional. The end position of the subtitle in ticks.' })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .default(false)
          .meta({ description: 'Optional. Whether to copy the timestamps.' })
          .exactOptional(),
        addVttTimeMap: z
          .boolean()
          .default(false)
          .meta({ description: 'Optional. Whether to add a VTT time map.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStreamContainer: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
        static: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          })
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .int32()
          .nullable()
          .meta({ description: 'The segment lenght.' })
          .exactOptional(),
        minSegments: z
          .int32()
          .nullable()
          .meta({ description: 'The minimum number of segments.' })
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          })
          .exactOptional(),
        allowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' })
          .exactOptional(),
        allowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' })
          .exactOptional(),
        breakOnNonKeyFrames: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        audioSampleRate: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' })
          .exactOptional(),
        maxAudioBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' })
          .exactOptional(),
        audioBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        audioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        maxFramerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' })
          .exactOptional(),
        videoBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          })
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().nullable().meta({ description: 'Optional.' }).exactOptional(),
        maxVideoBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' })
          .exactOptional(),
        requireAvc: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require avc.' })
          .exactOptional(),
        deInterlace: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' })
          .exactOptional(),
        requireNonAnamorphic: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamporphic stream.' })
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' })
          .exactOptional(),
        cpuCoreLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' })
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          })
          .exactOptional(),
        videoStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          })
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' })
          .exactOptional(),
        stream: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdStreamContainer: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
        static: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
          })
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .int32()
          .nullable()
          .meta({ description: 'The segment lenght.' })
          .exactOptional(),
        minSegments: z
          .int32()
          .nullable()
          .meta({ description: 'The minimum number of segments.' })
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
          })
          .exactOptional(),
        allowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the video stream url.' })
          .exactOptional(),
        allowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to allow copying of the audio stream url.' })
          .exactOptional(),
        breakOnNonKeyFrames: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        audioSampleRate: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' })
          .exactOptional(),
        maxAudioBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum audio bit depth.' })
          .exactOptional(),
        audioBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        audioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
          })
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        maxFramerate: z
          .float32()
          .nullable()
          .meta({
            description:
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
          })
          .exactOptional(),
        copyTimestamps: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
          })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed horizontal resolution of the encoded video.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The fixed vertical resolution of the encoded video.' })
          .exactOptional(),
        videoBitRate: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
          })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
          })
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().nullable().meta({ description: 'Optional.' }).exactOptional(),
        maxVideoBitDepth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum video bit depth.' })
          .exactOptional(),
        requireAvc: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require avc.' })
          .exactOptional(),
        deInterlace: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to deinterlace the video.' })
          .exactOptional(),
        requireNonAnamorphic: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to require a non anamporphic stream.' })
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of audio channels to transcode.' })
          .exactOptional(),
        cpuCoreLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The limit of how many cpu cores to use.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' })
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
          })
          .exactOptional(),
        videoStreamIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
          })
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Optional. The streaming options.' })
          .exactOptional(),
        stream: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: t.procedure
    .input(
      z.object({
        videoId: z.uuid().meta({ description: 'Video ID.' }),
        mediaSourceId: z.string().meta({ description: 'Media Source ID.' }),
        index: z.int32().meta({ description: 'Attachment Index.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
