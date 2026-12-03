import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        itemId: z.uuid(),
        index: z.int32(),
        mediaSourceId: z.string(),
        segmentLength: z.int32(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosItemIdSubtitles: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        body: UploadSubtitleDtoSchema.meta({ description: 'Upload subtitles dto.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdSubtitlesIndex: t.procedure
    .input(z.object({ itemId: z.uuid(), index: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexRouteStartPositionTicksStreamRouteFormat:
    t.procedure
      .input(
        z.object({
          routeItemId: z.uuid(),
          routeMediaSourceId: z.string(),
          routeIndex: z.int32(),
          routeStartPositionTicks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          routeFormat: z.string(),
          itemId: z.uuid().exactOptional(),
          mediaSourceId: z.string().exactOptional(),
          index: z.int32().exactOptional(),
          startPositionTicks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          format: z.string().exactOptional(),
          endPositionTicks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          copyTimestamps: z.boolean().default(false).exactOptional(),
          addVttTimeMap: z.boolean().default(false).exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexStreamRouteFormat: t.procedure
    .input(
      z.object({
        routeItemId: z.uuid(),
        routeMediaSourceId: z.string(),
        routeIndex: z.int32(),
        routeFormat: z.string(),
        itemId: z.uuid().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        index: z.int32().exactOptional(),
        format: z.string().exactOptional(),
        endPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        copyTimestamps: z.boolean().default(false).exactOptional(),
        addVttTimeMap: z.boolean().default(false).exactOptional(),
        startPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdTrickplayWidthIndexJpg: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        width: z.int32(),
        index: z.int32(),
        mediaSourceId: z.uuid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdTrickplayWidthTilesM3u8: t.procedure
    .input(
      z.object({ itemId: z.uuid(), width: z.int32(), mediaSourceId: z.uuid().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: t.procedure
    .input(z.object({ videoId: z.uuid(), mediaSourceId: z.string(), index: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdAdditionalParts: t.procedure
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosItemIdAlternateSources: t.procedure
    .input(z.object({ itemId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosItemIdStream: t.procedure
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
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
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
  headVideosItemIdStream: t.procedure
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
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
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
  getVideosItemIdStreamContainer: t.procedure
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
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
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
  headVideosItemIdStreamContainer: t.procedure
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
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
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
  postVideosMergeVersions: t.procedure.input(z.object({ ids: z.array(z.uuid()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
