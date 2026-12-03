import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  EncodingContextSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

export const getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8 = os
  .route({
    method: 'GET',
    path: '/Videos/{itemId}/{mediaSourceId}/Subtitles/{index}/subtitles.m3u8',
    tags: ['Subtitle'],
    summary: 'Gets an HLS subtitle playlist.',
    successDescription: 'Subtitle playlist retrieved.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      mediaSourceId: z.string(),
      segmentLength: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosItemIdSubtitles = os
  .route({
    method: 'POST',
    path: '/Videos/{itemId}/Subtitles',
    tags: ['Subtitle'],
    summary: 'Upload an external subtitle file.',
    successStatus: 204,
    successDescription: 'Subtitle uploaded.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosItemIdSubtitlesIndex = os
  .route({
    method: 'DELETE',
    path: '/Videos/{itemId}/Subtitles/{index}',
    tags: ['Subtitle'],
    summary: 'Deletes an external subtitle file.',
    successStatus: 204,
    successDescription: 'Subtitle deleted.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexRouteStartPositionTicksStreamRouteFormat =
  os
    .route({
      method: 'GET',
      path: '/Videos/{routeItemId}/{routeMediaSourceId}/Subtitles/{routeIndex}/{routeStartPositionTicks}/Stream.{routeFormat}',
      tags: ['Subtitle'],
      summary: 'Gets subtitles in a specified format.',
      successDescription: 'File returned.',
    })
    .input(
      z.object({
        routeItemId: z.uuid(),
        routeMediaSourceId: z.string(),
        routeIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        routeStartPositionTicks: z.coerce.bigint().pipe(z.int64()),
        routeFormat: z.string(),
        itemId: z.uuid().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        format: z.string().exactOptional(),
        endPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        copyTimestamps: z.stringbool().default(false).exactOptional(),
        addVttTimeMap: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexStreamRouteFormat = os
  .route({
    method: 'GET',
    path: '/Videos/{routeItemId}/{routeMediaSourceId}/Subtitles/{routeIndex}/Stream.{routeFormat}',
    tags: ['Subtitle'],
    summary: 'Gets subtitles in a specified format.',
    successDescription: 'File returned.',
  })
  .input(
    z.object({
      routeItemId: z.uuid(),
      routeMediaSourceId: z.string(),
      routeIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      routeFormat: z.string(),
      itemId: z.uuid().exactOptional(),
      mediaSourceId: z.string().exactOptional(),
      index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      format: z.string().exactOptional(),
      endPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      copyTimestamps: z.stringbool().default(false).exactOptional(),
      addVttTimeMap: z.stringbool().default(false).exactOptional(),
      startPositionTicks: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosItemIdTrickplayWidthIndexJpg = os
  .route({
    method: 'GET',
    path: '/Videos/{itemId}/Trickplay/{width}/{index}.jpg',
    tags: ['TrickPlay'],
    summary: 'Gets a trickplay tile image.',
    successDescription: 'Tile image not found at specified index.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      width: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      mediaSourceId: z.uuid().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosItemIdTrickplayWidthTilesM3u8 = os
  .route({
    method: 'GET',
    path: '/Videos/{itemId}/Trickplay/{width}/tiles.m3u8',
    tags: ['TrickPlay'],
    summary: 'Gets an image tiles playlist for trickplay.',
    successDescription: 'Tiles playlist returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      width: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      mediaSourceId: z.uuid().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdMediaSourceIdAttachmentsIndex = os
  .route({
    method: 'GET',
    path: '/Videos/{videoId}/{mediaSourceId}/Attachments/{index}',
    tags: ['Video'],
    summary: 'Get video attachment.',
    successDescription: 'Attachment retrieved.',
  })
  .input(
    z.object({
      videoId: z.uuid(),
      mediaSourceId: z.string(),
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosItemIdAdditionalParts = os
  .route({
    method: 'GET',
    path: '/Videos/{itemId}/AdditionalParts',
    tags: ['Video'],
    summary: 'Gets additional parts for a video.',
    successDescription: 'Additional parts returned.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosItemIdAlternateSources = os
  .route({
    method: 'DELETE',
    path: '/Videos/{itemId}/AlternateSources',
    tags: ['Video'],
    summary: 'Removes alternate video sources.',
    successStatus: 204,
    successDescription: 'Alternate sources deleted.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosItemIdStream = os
  .route({
    method: 'GET',
    path: '/Videos/{itemId}/stream',
    tags: ['Video'],
    summary: 'Gets a video stream.',
    successDescription: 'Video stream returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      container: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      static: z.stringbool().exactOptional(),
      params: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      deviceProfileId: z.string().exactOptional(),
      playSessionId: z.string().exactOptional(),
      segmentContainer: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      segmentLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minSegments: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      mediaSourceId: z.string().exactOptional(),
      deviceId: z.string().exactOptional(),
      audioCodec: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      enableAutoStreamCopy: z.stringbool().exactOptional(),
      allowVideoStreamCopy: z.stringbool().exactOptional(),
      allowAudioStreamCopy: z.stringbool().exactOptional(),
      audioSampleRate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxAudioBitDepth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      audioBitRate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      audioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxAudioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      profile: z.string().exactOptional(),
      level: z
        .string()
        .regex(/-?[0-9]+(?:\.[0-9]+)?/)
        .exactOptional(),
      framerate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      maxFramerate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      copyTimestamps: z.stringbool().exactOptional(),
      startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      videoBitRate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      subtitleStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
      maxRefFrames: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxVideoBitDepth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      requireAvc: z.stringbool().exactOptional(),
      deInterlace: z.stringbool().exactOptional(),
      requireNonAnamorphic: z.stringbool().exactOptional(),
      transcodingMaxAudioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cpuCoreLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      liveStreamId: z.string().exactOptional(),
      enableMpegtsM2TsMode: z.stringbool().exactOptional(),
      videoCodec: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      subtitleCodec: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      transcodeReasons: z.string().exactOptional(),
      audioStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      videoStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      context: EncodingContextSchema.exactOptional(),
      streamOptions: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(z.string(), z.string().nullable()),
        )
        .exactOptional(),
      enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosItemIdStreamContainer = os
  .route({
    method: 'GET',
    path: '/Videos/{itemId}/stream.{container}',
    tags: ['Video'],
    summary: 'Gets a video stream.',
    successDescription: 'Video stream returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
      static: z.stringbool().exactOptional(),
      params: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      deviceProfileId: z.string().exactOptional(),
      playSessionId: z.string().exactOptional(),
      segmentContainer: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      segmentLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minSegments: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      mediaSourceId: z.string().exactOptional(),
      deviceId: z.string().exactOptional(),
      audioCodec: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      enableAutoStreamCopy: z.stringbool().exactOptional(),
      allowVideoStreamCopy: z.stringbool().exactOptional(),
      allowAudioStreamCopy: z.stringbool().exactOptional(),
      audioSampleRate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxAudioBitDepth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      audioBitRate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      audioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxAudioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      profile: z.string().exactOptional(),
      level: z
        .string()
        .regex(/-?[0-9]+(?:\.[0-9]+)?/)
        .exactOptional(),
      framerate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      maxFramerate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      copyTimestamps: z.stringbool().exactOptional(),
      startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxWidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxHeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      videoBitRate: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      subtitleStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
      maxRefFrames: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxVideoBitDepth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      requireAvc: z.stringbool().exactOptional(),
      deInterlace: z.stringbool().exactOptional(),
      requireNonAnamorphic: z.stringbool().exactOptional(),
      transcodingMaxAudioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cpuCoreLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      liveStreamId: z.string().exactOptional(),
      enableMpegtsM2TsMode: z.stringbool().exactOptional(),
      videoCodec: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      subtitleCodec: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      transcodeReasons: z.string().exactOptional(),
      audioStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      videoStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      context: EncodingContextSchema.exactOptional(),
      streamOptions: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(z.string(), z.string().nullable()),
        )
        .exactOptional(),
      enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosMergeVersions = os
  .route({
    method: 'POST',
    path: '/Videos/MergeVersions',
    tags: ['Video'],
    summary: 'Merges videos into a single record.',
    successStatus: 204,
    successDescription: 'Videos merged.',
  })
  .input(
    z.object({
      ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
