import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseItemDtoQueryResultSchema,
  EncodingContextSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

const t = initTRPC.create()

export const VideosRouter = t.router({
  deleteVideosActiveEncodings: t.procedure
    .input(
      v.partial(
        v.object({
          deviceId: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
          playSessionId: v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosMergeVersions: t.procedure
    .input(
      v.object({
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Item id list. This allows multiple, comma delimited.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdAdditionalParts: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdAlternateSources: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosItemIdSubtitles: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item the subtitle belongs to.'),
        ),
        Data: v.pipe(v.string(), v.description('Gets or sets the subtitle data.')),
        Format: v.pipe(v.string(), v.description('Gets or sets the subtitle format.')),
        IsForced: v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether the subtitle is forced.'),
        ),
        Language: v.pipe(v.string(), v.description('Gets or sets the subtitle language.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdSubtitlesIndex: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index of the subtitle file.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHlsPlaylistIdStreamM3u8: t.procedure
    .input(
      v.object({
        itemId: v.pipe(v.string(), v.description('The video id.')),
        playlistId: v.pipe(v.string(), v.description('The playlist id.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainer: t.procedure
    .input(
      v.object({
        itemId: v.pipe(v.string(), v.description('The item id.')),
        playlistId: v.pipe(v.string(), v.description('The playlist id.')),
        segmentId: v.pipe(v.string(), v.description('The segment id.')),
        segmentContainer: v.pipe(v.string(), v.description('The segment container.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdHls1PlaylistIdSegmentIdContainer: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        playlistId: v.pipe(v.string(), v.description('The playlist id.')),
        segmentId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The segment id.'),
        ),
        container: v.pipe(
          v.string(),
          v.description(
            'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          ),
        ),
        static: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The streaming parameters.')),
        ),
        tag: v.optional(v.pipe(v.nullable(v.string()), v.description('The tag.'))),
        deviceProfileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. The dlna device profile id to utilize.'),
          ),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        segmentContainer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The segment container.')),
        ),
        segmentLength: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The segment lenght.'),
          ),
        ),
        minSegments: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The minimum number of segments.'),
          ),
        ),
        mediaSourceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The media version id, if playing an alternate version.'),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
        ),
        audioCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            ),
          ),
        ),
        enableAutoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the video stream url.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the audio stream url.'),
          ),
        ),
        breakOnNonKeyFrames: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to break on non key frames.'),
          ),
        ),
        audioSampleRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Specify a specific audio sample rate, e.g. 44100.'),
          ),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum audio bit depth.'),
          ),
        ),
        audioBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        audioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            ),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            ),
          ),
        ),
        framerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        maxFramerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        copyTimestamps: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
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
            v.description('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed horizontal resolution of the encoded video.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed vertical resolution of the encoded video.'),
          ),
        ),
        videoBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
          ),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional.'),
          ),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum video bit depth.'),
          ),
        ),
        requireAvc: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Whether to require avc.')),
        ),
        deInterlace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to deinterlace the video.'),
          ),
        ),
        requireNonAnamorphic: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to require a non anamorphic stream.'),
          ),
        ),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of audio channels to transcode.'),
          ),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit of how many cpu cores to use.'),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        enableMpegtsM2TsMode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable the MpegtsM2Ts mode.'),
          ),
        ),
        videoCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            ),
          ),
        ),
        subtitleCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify a subtitle codec to encode to.'),
          ),
        ),
        transcodeReasons: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The transcoding reason.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
          ),
        ),
        videoStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
          ),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Optional. The streaming options.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdLiveM3u8: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        container: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The audio container.')),
        ),
        static: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The streaming parameters.')),
        ),
        tag: v.optional(v.pipe(v.nullable(v.string()), v.description('The tag.'))),
        deviceProfileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. The dlna device profile id to utilize.'),
          ),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        segmentContainer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The segment container.')),
        ),
        segmentLength: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The segment lenght.'),
          ),
        ),
        minSegments: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The minimum number of segments.'),
          ),
        ),
        mediaSourceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The media version id, if playing an alternate version.'),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
        ),
        audioCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            ),
          ),
        ),
        enableAutoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the video stream url.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the audio stream url.'),
          ),
        ),
        breakOnNonKeyFrames: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to break on non key frames.'),
          ),
        ),
        audioSampleRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Specify a specific audio sample rate, e.g. 44100.'),
          ),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum audio bit depth.'),
          ),
        ),
        audioBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        audioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            ),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            ),
          ),
        ),
        framerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        maxFramerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        copyTimestamps: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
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
            v.description('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed horizontal resolution of the encoded video.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed vertical resolution of the encoded video.'),
          ),
        ),
        videoBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
          ),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional.'),
          ),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum video bit depth.'),
          ),
        ),
        requireAvc: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Whether to require avc.')),
        ),
        deInterlace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to deinterlace the video.'),
          ),
        ),
        requireNonAnamorphic: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to require a non anamorphic stream.'),
          ),
        ),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of audio channels to transcode.'),
          ),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit of how many cpu cores to use.'),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        enableMpegtsM2TsMode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable the MpegtsM2Ts mode.'),
          ),
        ),
        videoCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            ),
          ),
        ),
        subtitleCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify a subtitle codec to encode to.'),
          ),
        ),
        transcodeReasons: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The transcoding reason.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
          ),
        ),
        videoStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
          ),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Optional. The streaming options.'),
          ),
        ),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max width.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max height.'),
          ),
        ),
        enableSubtitlesInManifest: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable subtitles in the manifest.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMainM3u8: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        static: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The streaming parameters.')),
        ),
        tag: v.optional(v.pipe(v.nullable(v.string()), v.description('The tag.'))),
        deviceProfileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. The dlna device profile id to utilize.'),
          ),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        segmentContainer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The segment container.')),
        ),
        segmentLength: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The segment length.'),
          ),
        ),
        minSegments: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The minimum number of segments.'),
          ),
        ),
        mediaSourceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The media version id, if playing an alternate version.'),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
        ),
        audioCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            ),
          ),
        ),
        enableAutoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the video stream url.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the audio stream url.'),
          ),
        ),
        breakOnNonKeyFrames: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to break on non key frames.'),
          ),
        ),
        audioSampleRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Specify a specific audio sample rate, e.g. 44100.'),
          ),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum audio bit depth.'),
          ),
        ),
        audioBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        audioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            ),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            ),
          ),
        ),
        framerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        maxFramerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        copyTimestamps: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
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
            v.description('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed horizontal resolution of the encoded video.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed vertical resolution of the encoded video.'),
          ),
        ),
        videoBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
          ),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional.'),
          ),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum video bit depth.'),
          ),
        ),
        requireAvc: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Whether to require avc.')),
        ),
        deInterlace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to deinterlace the video.'),
          ),
        ),
        requireNonAnamorphic: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to require a non anamorphic stream.'),
          ),
        ),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of audio channels to transcode.'),
          ),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit of how many cpu cores to use.'),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        enableMpegtsM2TsMode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable the MpegtsM2Ts mode.'),
          ),
        ),
        videoCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            ),
          ),
        ),
        subtitleCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify a subtitle codec to encode to.'),
          ),
        ),
        transcodeReasons: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The transcoding reason.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
          ),
        ),
        videoStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
          ),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Optional. The streaming options.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMasterM3u8: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        static: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The streaming parameters.')),
        ),
        tag: v.optional(v.pipe(v.nullable(v.string()), v.description('The tag.'))),
        deviceProfileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. The dlna device profile id to utilize.'),
          ),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        segmentContainer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The segment container.')),
        ),
        segmentLength: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The segment length.'),
          ),
        ),
        minSegments: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The minimum number of segments.'),
          ),
        ),
        mediaSourceId: v.pipe(
          v.string(),
          v.description('The media version id, if playing an alternate version.'),
        ),
        deviceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
        ),
        audioCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            ),
          ),
        ),
        enableAutoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the video stream url.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the audio stream url.'),
          ),
        ),
        breakOnNonKeyFrames: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to break on non key frames.'),
          ),
        ),
        audioSampleRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Specify a specific audio sample rate, e.g. 44100.'),
          ),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum audio bit depth.'),
          ),
        ),
        audioBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        audioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            ),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            ),
          ),
        ),
        framerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        maxFramerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        copyTimestamps: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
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
            v.description('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed horizontal resolution of the encoded video.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed vertical resolution of the encoded video.'),
          ),
        ),
        videoBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
          ),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional.'),
          ),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum video bit depth.'),
          ),
        ),
        requireAvc: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Whether to require avc.')),
        ),
        deInterlace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to deinterlace the video.'),
          ),
        ),
        requireNonAnamorphic: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to require a non anamorphic stream.'),
          ),
        ),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of audio channels to transcode.'),
          ),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit of how many cpu cores to use.'),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        enableMpegtsM2TsMode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable the MpegtsM2Ts mode.'),
          ),
        ),
        videoCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            ),
          ),
        ),
        subtitleCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify a subtitle codec to encode to.'),
          ),
        ),
        transcodeReasons: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The transcoding reason.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
          ),
        ),
        videoStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
          ),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Optional. The streaming options.'),
          ),
        ),
        enableAdaptiveBitrateStreaming: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Enable adaptive bitrate streaming.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdMasterM3u8: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        static: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The streaming parameters.')),
        ),
        tag: v.optional(v.pipe(v.nullable(v.string()), v.description('The tag.'))),
        deviceProfileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. The dlna device profile id to utilize.'),
          ),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        segmentContainer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The segment container.')),
        ),
        segmentLength: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The segment length.'),
          ),
        ),
        minSegments: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The minimum number of segments.'),
          ),
        ),
        mediaSourceId: v.pipe(
          v.string(),
          v.description('The media version id, if playing an alternate version.'),
        ),
        deviceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
        ),
        audioCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            ),
          ),
        ),
        enableAutoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the video stream url.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the audio stream url.'),
          ),
        ),
        breakOnNonKeyFrames: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to break on non key frames.'),
          ),
        ),
        audioSampleRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Specify a specific audio sample rate, e.g. 44100.'),
          ),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum audio bit depth.'),
          ),
        ),
        audioBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        audioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            ),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            ),
          ),
        ),
        framerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        maxFramerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        copyTimestamps: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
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
            v.description('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed horizontal resolution of the encoded video.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed vertical resolution of the encoded video.'),
          ),
        ),
        videoBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
          ),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional.'),
          ),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum video bit depth.'),
          ),
        ),
        requireAvc: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Whether to require avc.')),
        ),
        deInterlace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to deinterlace the video.'),
          ),
        ),
        requireNonAnamorphic: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to require a non anamorphic stream.'),
          ),
        ),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of audio channels to transcode.'),
          ),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit of how many cpu cores to use.'),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        enableMpegtsM2TsMode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable the MpegtsM2Ts mode.'),
          ),
        ),
        videoCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            ),
          ),
        ),
        subtitleCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify a subtitle codec to encode to.'),
          ),
        ),
        transcodeReasons: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The transcoding reason.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
          ),
        ),
        videoStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
          ),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Optional. The streaming options.'),
          ),
        ),
        enableAdaptiveBitrateStreaming: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Enable adaptive bitrate streaming.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStream: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        container: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
            ),
          ),
        ),
        static: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The streaming parameters.')),
        ),
        tag: v.optional(v.pipe(v.nullable(v.string()), v.description('The tag.'))),
        deviceProfileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. The dlna device profile id to utilize.'),
          ),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        segmentContainer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The segment container.')),
        ),
        segmentLength: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The segment length.'),
          ),
        ),
        minSegments: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The minimum number of segments.'),
          ),
        ),
        mediaSourceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The media version id, if playing an alternate version.'),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
        ),
        audioCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            ),
          ),
        ),
        enableAutoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the video stream url.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the audio stream url.'),
          ),
        ),
        breakOnNonKeyFrames: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to break on non key frames.'),
          ),
        ),
        audioSampleRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Specify a specific audio sample rate, e.g. 44100.'),
          ),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum audio bit depth.'),
          ),
        ),
        audioBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        audioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            ),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            ),
          ),
        ),
        framerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        maxFramerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        copyTimestamps: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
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
            v.description('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed horizontal resolution of the encoded video.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed vertical resolution of the encoded video.'),
          ),
        ),
        videoBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
          ),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional.'),
          ),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum video bit depth.'),
          ),
        ),
        requireAvc: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Whether to require avc.')),
        ),
        deInterlace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to deinterlace the video.'),
          ),
        ),
        requireNonAnamorphic: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to require a non anamorphic stream.'),
          ),
        ),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of audio channels to transcode.'),
          ),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit of how many cpu cores to use.'),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        enableMpegtsM2TsMode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable the MpegtsM2Ts mode.'),
          ),
        ),
        videoCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            ),
          ),
        ),
        subtitleCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify a subtitle codec to encode to.'),
          ),
        ),
        transcodeReasons: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The transcoding reason.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
          ),
        ),
        videoStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
          ),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Optional. The streaming options.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdStream: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        container: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
            ),
          ),
        ),
        static: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The streaming parameters.')),
        ),
        tag: v.optional(v.pipe(v.nullable(v.string()), v.description('The tag.'))),
        deviceProfileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. The dlna device profile id to utilize.'),
          ),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        segmentContainer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The segment container.')),
        ),
        segmentLength: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The segment length.'),
          ),
        ),
        minSegments: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The minimum number of segments.'),
          ),
        ),
        mediaSourceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The media version id, if playing an alternate version.'),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
        ),
        audioCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            ),
          ),
        ),
        enableAutoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the video stream url.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the audio stream url.'),
          ),
        ),
        breakOnNonKeyFrames: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to break on non key frames.'),
          ),
        ),
        audioSampleRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Specify a specific audio sample rate, e.g. 44100.'),
          ),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum audio bit depth.'),
          ),
        ),
        audioBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        audioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            ),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            ),
          ),
        ),
        framerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        maxFramerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        copyTimestamps: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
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
            v.description('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed horizontal resolution of the encoded video.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed vertical resolution of the encoded video.'),
          ),
        ),
        videoBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
          ),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional.'),
          ),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum video bit depth.'),
          ),
        ),
        requireAvc: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Whether to require avc.')),
        ),
        deInterlace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to deinterlace the video.'),
          ),
        ),
        requireNonAnamorphic: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to require a non anamorphic stream.'),
          ),
        ),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of audio channels to transcode.'),
          ),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit of how many cpu cores to use.'),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        enableMpegtsM2TsMode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable the MpegtsM2Ts mode.'),
          ),
        ),
        videoCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            ),
          ),
        ),
        subtitleCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify a subtitle codec to encode to.'),
          ),
        ),
        transcodeReasons: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The transcoding reason.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
          ),
        ),
        videoStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
          ),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Optional. The streaming options.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormat: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        mediaSourceId: v.pipe(v.string(), v.description('The media source id.')),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The subtitle stream index.'),
        ),
        format: v.pipe(v.string(), v.description('The format of the returned subtitle.')),
        endPositionTicks: v.optional(
          v.pipe(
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
            v.description('Optional. The end position of the subtitle in ticks.'),
          ),
        ),
        copyTimestamps: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Optional. Whether to copy the timestamps.'),
        ),
        addVttTimeMap: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Optional. Whether to add a VTT time map.'),
        ),
        startPositionTicks: v.pipe(
          v.optional(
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
            0n,
          ),
          v.description('Optional. The start position of the subtitle in ticks.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The subtitle stream index.'),
        ),
        mediaSourceId: v.pipe(v.string(), v.description('The media source id.')),
        segmentLength: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The subtitle segment length.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormat: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        mediaSourceId: v.pipe(v.string(), v.description('The media source id.')),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The subtitle stream index.'),
        ),
        startPositionTicks: v.pipe(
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
          v.description('Optional. The start position of the subtitle in ticks.'),
        ),
        format: v.pipe(v.string(), v.description('The format of the returned subtitle.')),
        endPositionTicks: v.optional(
          v.pipe(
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
            v.description('Optional. The end position of the subtitle in ticks.'),
          ),
        ),
        copyTimestamps: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Optional. Whether to copy the timestamps.'),
        ),
        addVttTimeMap: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Optional. Whether to add a VTT time map.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStreamContainer: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        container: v.pipe(
          v.string(),
          v.description(
            'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          ),
        ),
        static: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The streaming parameters.')),
        ),
        tag: v.optional(v.pipe(v.nullable(v.string()), v.description('The tag.'))),
        deviceProfileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. The dlna device profile id to utilize.'),
          ),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        segmentContainer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The segment container.')),
        ),
        segmentLength: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The segment lenght.'),
          ),
        ),
        minSegments: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The minimum number of segments.'),
          ),
        ),
        mediaSourceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The media version id, if playing an alternate version.'),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
        ),
        audioCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            ),
          ),
        ),
        enableAutoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the video stream url.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the audio stream url.'),
          ),
        ),
        breakOnNonKeyFrames: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to break on non key frames.'),
          ),
        ),
        audioSampleRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Specify a specific audio sample rate, e.g. 44100.'),
          ),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum audio bit depth.'),
          ),
        ),
        audioBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        audioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            ),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            ),
          ),
        ),
        framerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        maxFramerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        copyTimestamps: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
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
            v.description('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed horizontal resolution of the encoded video.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed vertical resolution of the encoded video.'),
          ),
        ),
        videoBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
          ),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional.'),
          ),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum video bit depth.'),
          ),
        ),
        requireAvc: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Whether to require avc.')),
        ),
        deInterlace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to deinterlace the video.'),
          ),
        ),
        requireNonAnamorphic: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to require a non anamporphic stream.'),
          ),
        ),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of audio channels to transcode.'),
          ),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit of how many cpu cores to use.'),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        enableMpegtsM2TsMode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable the MpegtsM2Ts mode.'),
          ),
        ),
        videoCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            ),
          ),
        ),
        subtitleCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify a subtitle codec to encode to.'),
          ),
        ),
        transcodeReasons: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The transcoding reason.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
          ),
        ),
        videoStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
          ),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Optional. The streaming options.'),
          ),
        ),
        stream: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdStreamContainer: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        container: v.pipe(
          v.string(),
          v.description(
            'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          ),
        ),
        static: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The streaming parameters.')),
        ),
        tag: v.optional(v.pipe(v.nullable(v.string()), v.description('The tag.'))),
        deviceProfileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. The dlna device profile id to utilize.'),
          ),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        segmentContainer: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The segment container.')),
        ),
        segmentLength: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The segment lenght.'),
          ),
        ),
        minSegments: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The minimum number of segments.'),
          ),
        ),
        mediaSourceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The media version id, if playing an alternate version.'),
          ),
        ),
        deviceId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The device id of the client requesting. Used to stop encoding processes when needed.',
            ),
          ),
        ),
        audioCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
            ),
          ),
        ),
        enableAutoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the video stream url.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to allow copying of the audio stream url.'),
          ),
        ),
        breakOnNonKeyFrames: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to break on non key frames.'),
          ),
        ),
        audioSampleRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Specify a specific audio sample rate, e.g. 44100.'),
          ),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum audio bit depth.'),
          ),
        ),
        audioBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        audioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
            ),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
            ),
          ),
        ),
        framerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        maxFramerate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
          ),
        ),
        copyTimestamps: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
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
            v.description('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed horizontal resolution of the encoded video.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The fixed vertical resolution of the encoded video.'),
          ),
        ),
        videoBitRate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
          ),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional.'),
          ),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum video bit depth.'),
          ),
        ),
        requireAvc: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Whether to require avc.')),
        ),
        deInterlace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to deinterlace the video.'),
          ),
        ),
        requireNonAnamorphic: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to require a non anamporphic stream.'),
          ),
        ),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of audio channels to transcode.'),
          ),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit of how many cpu cores to use.'),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        enableMpegtsM2TsMode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Whether to enable the MpegtsM2Ts mode.'),
          ),
        ),
        videoCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
            ),
          ),
        ),
        subtitleCodec: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify a subtitle codec to encode to.'),
          ),
        ),
        transcodeReasons: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The transcoding reason.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
          ),
        ),
        videoStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
          ),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Optional. The streaming options.'),
          ),
        ),
        stream: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: t.procedure
    .input(
      v.object({
        videoId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Video ID.'),
        ),
        mediaSourceId: v.pipe(v.string(), v.description('Media Source ID.')),
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Attachment Index.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
