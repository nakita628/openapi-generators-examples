import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        mediaSourceId: v.string(),
        segmentLength: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosItemIdSubtitles: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.pipe(UploadSubtitleDtoSchema, v.description('Upload subtitles dto.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdSubtitlesIndex: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexRouteStartPositionTicksStreamRouteFormat:
    t.procedure
      .input(
        v.object({
          routeItemId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          routeMediaSourceId: v.string(),
          routeIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          routeStartPositionTicks: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          routeFormat: v.string(),
          itemId: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          mediaSourceId: v.optional(v.string()),
          index: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          startPositionTicks: v.optional(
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
          format: v.optional(v.string()),
          endPositionTicks: v.optional(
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
          copyTimestamps: v.optional(v.boolean(), false),
          addVttTimeMap: v.optional(v.boolean(), false),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexStreamRouteFormat: t.procedure
    .input(
      v.object({
        routeItemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        routeMediaSourceId: v.string(),
        routeIndex: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        routeFormat: v.string(),
        itemId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        mediaSourceId: v.optional(v.string()),
        index: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        format: v.optional(v.string()),
        endPositionTicks: v.optional(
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
        copyTimestamps: v.optional(v.boolean(), false),
        addVttTimeMap: v.optional(v.boolean(), false),
        startPositionTicks: v.optional(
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdTrickplayWidthIndexJpg: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        mediaSourceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdTrickplayWidthTilesM3u8: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        mediaSourceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: t.procedure
    .input(
      v.object({
        videoId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        mediaSourceId: v.string(),
        index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdAdditionalParts: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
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
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        container: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        static: v.optional(v.boolean()),
        params: v.optional(v.string()),
        tag: v.optional(v.string()),
        deviceProfileId: v.optional(v.string()),
        playSessionId: v.optional(v.string()),
        segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        segmentLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minSegments: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        mediaSourceId: v.optional(v.string()),
        deviceId: v.optional(v.string()),
        audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        enableAutoStreamCopy: v.optional(v.boolean()),
        allowVideoStreamCopy: v.optional(v.boolean()),
        allowAudioStreamCopy: v.optional(v.boolean()),
        audioSampleRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        profile: v.optional(v.string()),
        level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
        framerate: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        maxFramerate: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        copyTimestamps: v.optional(v.boolean()),
        startTimeTicks: v.optional(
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
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxWidth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxHeight: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        videoBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        requireAvc: v.optional(v.boolean()),
        deInterlace: v.optional(v.boolean()),
        requireNonAnamorphic: v.optional(v.boolean()),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        liveStreamId: v.optional(v.string()),
        enableMpegtsM2TsMode: v.optional(v.boolean()),
        videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        transcodeReasons: v.optional(v.string()),
        audioStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        videoStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
        enableAudioVbrEncoding: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdStream: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        container: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        static: v.optional(v.boolean()),
        params: v.optional(v.string()),
        tag: v.optional(v.string()),
        deviceProfileId: v.optional(v.string()),
        playSessionId: v.optional(v.string()),
        segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        segmentLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minSegments: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        mediaSourceId: v.optional(v.string()),
        deviceId: v.optional(v.string()),
        audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        enableAutoStreamCopy: v.optional(v.boolean()),
        allowVideoStreamCopy: v.optional(v.boolean()),
        allowAudioStreamCopy: v.optional(v.boolean()),
        audioSampleRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        profile: v.optional(v.string()),
        level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
        framerate: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        maxFramerate: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        copyTimestamps: v.optional(v.boolean()),
        startTimeTicks: v.optional(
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
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxWidth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxHeight: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        videoBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        requireAvc: v.optional(v.boolean()),
        deInterlace: v.optional(v.boolean()),
        requireNonAnamorphic: v.optional(v.boolean()),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        liveStreamId: v.optional(v.string()),
        enableMpegtsM2TsMode: v.optional(v.boolean()),
        videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        transcodeReasons: v.optional(v.string()),
        audioStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        videoStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
        enableAudioVbrEncoding: v.optional(v.boolean(), true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStreamContainer: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        container: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
        static: v.optional(v.boolean()),
        params: v.optional(v.string()),
        tag: v.optional(v.string()),
        deviceProfileId: v.optional(v.string()),
        playSessionId: v.optional(v.string()),
        segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        segmentLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minSegments: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        mediaSourceId: v.optional(v.string()),
        deviceId: v.optional(v.string()),
        audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        enableAutoStreamCopy: v.optional(v.boolean()),
        allowVideoStreamCopy: v.optional(v.boolean()),
        allowAudioStreamCopy: v.optional(v.boolean()),
        audioSampleRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        profile: v.optional(v.string()),
        level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
        framerate: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        maxFramerate: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        copyTimestamps: v.optional(v.boolean()),
        startTimeTicks: v.optional(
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
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxWidth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxHeight: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        videoBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        requireAvc: v.optional(v.boolean()),
        deInterlace: v.optional(v.boolean()),
        requireNonAnamorphic: v.optional(v.boolean()),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        liveStreamId: v.optional(v.string()),
        enableMpegtsM2TsMode: v.optional(v.boolean()),
        videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        transcodeReasons: v.optional(v.string()),
        audioStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        videoStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
        enableAudioVbrEncoding: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headVideosItemIdStreamContainer: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        container: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)),
        static: v.optional(v.boolean()),
        params: v.optional(v.string()),
        tag: v.optional(v.string()),
        deviceProfileId: v.optional(v.string()),
        playSessionId: v.optional(v.string()),
        segmentContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        segmentLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minSegments: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        mediaSourceId: v.optional(v.string()),
        deviceId: v.optional(v.string()),
        audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        enableAutoStreamCopy: v.optional(v.boolean()),
        allowVideoStreamCopy: v.optional(v.boolean()),
        allowAudioStreamCopy: v.optional(v.boolean()),
        audioSampleRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        profile: v.optional(v.string()),
        level: v.optional(v.pipe(v.string(), v.regex(/-?[0-9]+(?:\.[0-9]+)?/))),
        framerate: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        maxFramerate: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        copyTimestamps: v.optional(v.boolean()),
        startTimeTicks: v.optional(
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
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxWidth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxHeight: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        videoBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        subtitleMethod: v.optional(SubtitleDeliveryMethodSchema),
        maxRefFrames: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxVideoBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        requireAvc: v.optional(v.boolean()),
        deInterlace: v.optional(v.boolean()),
        requireNonAnamorphic: v.optional(v.boolean()),
        transcodingMaxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cpuCoreLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        liveStreamId: v.optional(v.string()),
        enableMpegtsM2TsMode: v.optional(v.boolean()),
        videoCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        subtitleCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        transcodeReasons: v.optional(v.string()),
        audioStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        videoStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        context: v.optional(EncodingContextSchema),
        streamOptions: v.optional(v.record(v.string(), v.nullable(v.string()))),
        enableAudioVbrEncoding: v.optional(v.boolean(), true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosMergeVersions: t.procedure
    .input(
      v.object({
        ids: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
