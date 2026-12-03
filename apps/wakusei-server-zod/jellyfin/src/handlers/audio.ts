import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EncodingContextSchema,
  LyricDtoSchema,
  MediaStreamProtocolSchema,
  RemoteLyricInfoDtoSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

export const getAudioItemIdStream = os
  .route({
    method: 'GET',
    path: '/Audio/{itemId}/stream',
    tags: ['Audio'],
    summary: 'Gets an audio stream.',
    successDescription: 'Audio stream returned.',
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

export const getAudioItemIdStreamContainer = os
  .route({
    method: 'GET',
    path: '/Audio/{itemId}/stream.{container}',
    tags: ['Audio'],
    summary: 'Gets an audio stream.',
    successDescription: 'Audio stream returned.',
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

export const getAudioItemIdLyrics = os
  .route({
    method: 'GET',
    path: '/Audio/{itemId}/Lyrics',
    tags: ['Lyric'],
    summary: "Gets an item's lyrics.",
    successDescription: 'Lyrics returned.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .output(LyricDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAudioItemIdLyrics = os
  .route({
    method: 'POST',
    path: '/Audio/{itemId}/Lyrics',
    tags: ['Lyric'],
    summary: 'Upload an external lyric file.',
    successDescription: 'Lyrics uploaded.',
  })
  .input(z.object({ itemId: z.uuid(), fileName: z.string() }))
  .output(LyricDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAudioItemIdLyrics = os
  .route({
    method: 'DELETE',
    path: '/Audio/{itemId}/Lyrics',
    tags: ['Lyric'],
    summary: 'Deletes an external lyric file.',
    successStatus: 204,
    successDescription: 'Lyric deleted.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAudioItemIdRemoteSearchLyrics = os
  .route({
    method: 'GET',
    path: '/Audio/{itemId}/RemoteSearch/Lyrics',
    tags: ['Lyric'],
    summary: 'Search remote lyrics.',
    successDescription: 'Lyrics retrieved.',
  })
  .input(z.object({ itemId: z.uuid() }))
  .output(z.array(RemoteLyricInfoDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAudioItemIdRemoteSearchLyricsLyricId = os
  .route({
    method: 'POST',
    path: '/Audio/{itemId}/RemoteSearch/Lyrics/{lyricId}',
    tags: ['Lyric'],
    summary: 'Downloads a remote lyric.',
    successDescription: 'Lyric downloaded.',
  })
  .input(z.object({ itemId: z.uuid(), lyricId: z.string() }))
  .output(LyricDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAudioItemIdUniversal = os
  .route({
    method: 'GET',
    path: '/Audio/{itemId}/universal',
    tags: ['Audio'],
    summary: 'Gets an audio stream.',
    successDescription: 'Audio stream returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      container: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      mediaSourceId: z.string().exactOptional(),
      deviceId: z.string().exactOptional(),
      userId: z.uuid().exactOptional(),
      audioCodec: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      maxAudioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      transcodingAudioChannels: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxStreamingBitrate: z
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
      startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      transcodingContainer: z
        .string()
        .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
        .exactOptional(),
      transcodingProtocol: MediaStreamProtocolSchema.exactOptional(),
      maxAudioSampleRate: z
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
      enableRemoteMedia: z.stringbool().exactOptional(),
      enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
      enableRedirection: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
