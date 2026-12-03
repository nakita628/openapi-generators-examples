import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        itemId: z.uuid(),
        container: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        static: z.boolean().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z.int32().exactOptional(),
        minSegments: z.int32().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.boolean().exactOptional(),
        allowVideoStreamCopy: z.boolean().exactOptional(),
        allowAudioStreamCopy: z.boolean().exactOptional(),
        audioSampleRate: z.int32().exactOptional(),
        maxAudioBitDepth: z.int32().exactOptional(),
        audioBitRate: z.int32().exactOptional(),
        audioChannels: z.int32().exactOptional(),
        maxAudioChannels: z.int32().exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z.float32().exactOptional(),
        maxFramerate: z.float32().exactOptional(),
        copyTimestamps: z.boolean().exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        videoBitRate: z.int32().exactOptional(),
        subtitleStreamIndex: z.int32().exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().exactOptional(),
        maxVideoBitDepth: z.int32().exactOptional(),
        requireAvc: z.boolean().exactOptional(),
        deInterlace: z.boolean().exactOptional(),
        requireNonAnamorphic: z.boolean().exactOptional(),
        transcodingMaxAudioChannels: z.int32().exactOptional(),
        cpuCoreLimit: z.int32().exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.boolean().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z.int32().exactOptional(),
        videoStreamIndex: z.int32().exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z.record(z.string(), z.string().nullable()).exactOptional(),
        enableAudioVbrEncoding: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdStream: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        container: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        static: z.boolean().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z.int32().exactOptional(),
        minSegments: z.int32().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.boolean().exactOptional(),
        allowVideoStreamCopy: z.boolean().exactOptional(),
        allowAudioStreamCopy: z.boolean().exactOptional(),
        audioSampleRate: z.int32().exactOptional(),
        maxAudioBitDepth: z.int32().exactOptional(),
        audioBitRate: z.int32().exactOptional(),
        audioChannels: z.int32().exactOptional(),
        maxAudioChannels: z.int32().exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z.float32().exactOptional(),
        maxFramerate: z.float32().exactOptional(),
        copyTimestamps: z.boolean().exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        videoBitRate: z.int32().exactOptional(),
        subtitleStreamIndex: z.int32().exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().exactOptional(),
        maxVideoBitDepth: z.int32().exactOptional(),
        requireAvc: z.boolean().exactOptional(),
        deInterlace: z.boolean().exactOptional(),
        requireNonAnamorphic: z.boolean().exactOptional(),
        transcodingMaxAudioChannels: z.int32().exactOptional(),
        cpuCoreLimit: z.int32().exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.boolean().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z.int32().exactOptional(),
        videoStreamIndex: z.int32().exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z.record(z.string(), z.string().nullable()).exactOptional(),
        enableAudioVbrEncoding: z.boolean().default(true).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdStreamContainer: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        static: z.boolean().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z.int32().exactOptional(),
        minSegments: z.int32().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.boolean().exactOptional(),
        allowVideoStreamCopy: z.boolean().exactOptional(),
        allowAudioStreamCopy: z.boolean().exactOptional(),
        audioSampleRate: z.int32().exactOptional(),
        maxAudioBitDepth: z.int32().exactOptional(),
        audioBitRate: z.int32().exactOptional(),
        audioChannels: z.int32().exactOptional(),
        maxAudioChannels: z.int32().exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z.float32().exactOptional(),
        maxFramerate: z.float32().exactOptional(),
        copyTimestamps: z.boolean().exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        videoBitRate: z.int32().exactOptional(),
        subtitleStreamIndex: z.int32().exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().exactOptional(),
        maxVideoBitDepth: z.int32().exactOptional(),
        requireAvc: z.boolean().exactOptional(),
        deInterlace: z.boolean().exactOptional(),
        requireNonAnamorphic: z.boolean().exactOptional(),
        transcodingMaxAudioChannels: z.int32().exactOptional(),
        cpuCoreLimit: z.int32().exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.boolean().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z.int32().exactOptional(),
        videoStreamIndex: z.int32().exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z.record(z.string(), z.string().nullable()).exactOptional(),
        enableAudioVbrEncoding: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdStreamContainer: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        static: z.boolean().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z.int32().exactOptional(),
        minSegments: z.int32().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.boolean().exactOptional(),
        allowVideoStreamCopy: z.boolean().exactOptional(),
        allowAudioStreamCopy: z.boolean().exactOptional(),
        audioSampleRate: z.int32().exactOptional(),
        maxAudioBitDepth: z.int32().exactOptional(),
        audioBitRate: z.int32().exactOptional(),
        audioChannels: z.int32().exactOptional(),
        maxAudioChannels: z.int32().exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z.float32().exactOptional(),
        maxFramerate: z.float32().exactOptional(),
        copyTimestamps: z.boolean().exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        videoBitRate: z.int32().exactOptional(),
        subtitleStreamIndex: z.int32().exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z.int32().exactOptional(),
        maxVideoBitDepth: z.int32().exactOptional(),
        requireAvc: z.boolean().exactOptional(),
        deInterlace: z.boolean().exactOptional(),
        requireNonAnamorphic: z.boolean().exactOptional(),
        transcodingMaxAudioChannels: z.int32().exactOptional(),
        cpuCoreLimit: z.int32().exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.boolean().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z.int32().exactOptional(),
        videoStreamIndex: z.int32().exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z.record(z.string(), z.string().nullable()).exactOptional(),
        enableAudioVbrEncoding: z.boolean().default(true).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdLyrics: t.procedure
    .input(z.object({ itemId: z.uuid() }))
    .output(LyricDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudioItemIdLyrics: t.procedure
    .input(z.object({ itemId: z.uuid(), fileName: z.string() }))
    .output(LyricDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudioItemIdLyrics: t.procedure.input(z.object({ itemId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAudioItemIdRemoteSearchLyrics: t.procedure
    .input(z.object({ itemId: z.uuid() }))
    .output(z.array(RemoteLyricInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudioItemIdRemoteSearchLyricsLyricId: t.procedure
    .input(z.object({ itemId: z.uuid(), lyricId: z.string() }))
    .output(LyricDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudioItemIdUniversal: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        container: z.array(z.string()).exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        maxAudioChannels: z.int32().exactOptional(),
        transcodingAudioChannels: z.int32().exactOptional(),
        maxStreamingBitrate: z.int32().exactOptional(),
        audioBitRate: z.int32().exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        transcodingContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodingProtocol: MediaStreamProtocolSchema.exactOptional(),
        maxAudioSampleRate: z.int32().exactOptional(),
        maxAudioBitDepth: z.int32().exactOptional(),
        enableRemoteMedia: z.boolean().exactOptional(),
        enableAudioVbrEncoding: z.boolean().default(true).exactOptional(),
        enableRedirection: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAudioItemIdUniversal: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        container: z.array(z.string()).exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        maxAudioChannels: z.int32().exactOptional(),
        transcodingAudioChannels: z.int32().exactOptional(),
        maxStreamingBitrate: z.int32().exactOptional(),
        audioBitRate: z.int32().exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        transcodingContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodingProtocol: MediaStreamProtocolSchema.exactOptional(),
        maxAudioSampleRate: z.int32().exactOptional(),
        maxAudioBitDepth: z.int32().exactOptional(),
        enableRemoteMedia: z.boolean().exactOptional(),
        enableAudioVbrEncoding: z.boolean().default(true).exactOptional(),
        enableRedirection: z.boolean().default(true).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
