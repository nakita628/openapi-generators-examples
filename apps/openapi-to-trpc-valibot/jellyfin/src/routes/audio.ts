import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  headAudioItemIdStream: t.procedure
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
  getAudioItemIdStreamContainer: t.procedure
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
  headAudioItemIdStreamContainer: t.procedure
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
  getAudioItemIdLyrics: t.procedure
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
    .output(LyricDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudioItemIdLyrics: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fileName: v.string(),
      }),
    )
    .output(LyricDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudioItemIdLyrics: t.procedure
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
  getAudioItemIdRemoteSearchLyrics: t.procedure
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
    .output(v.array(RemoteLyricInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudioItemIdRemoteSearchLyricsLyricId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        lyricId: v.string(),
      }),
    )
    .output(LyricDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdUniversal: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        container: v.optional(v.array(v.string())),
        mediaSourceId: v.optional(v.string()),
        deviceId: v.optional(v.string()),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        maxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        transcodingAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxStreamingBitrate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
        transcodingContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        transcodingProtocol: v.optional(MediaStreamProtocolSchema),
        maxAudioSampleRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        enableRemoteMedia: v.optional(v.boolean()),
        enableAudioVbrEncoding: v.optional(v.boolean(), true),
        enableRedirection: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdUniversal: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        container: v.optional(v.array(v.string())),
        mediaSourceId: v.optional(v.string()),
        deviceId: v.optional(v.string()),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        audioCodec: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        maxAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        transcodingAudioChannels: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxStreamingBitrate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audioBitRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
        transcodingContainer: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/))),
        transcodingProtocol: v.optional(MediaStreamProtocolSchema),
        maxAudioSampleRate: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxAudioBitDepth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        enableRemoteMedia: v.optional(v.boolean()),
        enableAudioVbrEncoding: v.optional(v.boolean(), true),
        enableRedirection: v.optional(v.boolean(), true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
