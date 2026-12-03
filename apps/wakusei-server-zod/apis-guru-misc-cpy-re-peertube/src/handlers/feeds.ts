import { os } from '@orpc/server'
import * as z from 'zod'
import { VideoPrivacySetSchema } from '../components'

export const getFeedsSubscriptionsFormat = os
  .route({
    method: 'GET',
    path: '/feeds/subscriptions.{format}',
    tags: ['Video Feeds'],
    summary: 'List videos of subscriptions tied to a token',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
      accountId: z.string(),
      token: z.string(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
      nsfw: z.enum(['true', 'false']).exactOptional(),
      isLocal: z.stringbool().exactOptional(),
      include: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
        )
        .exactOptional(),
      privacyOneOf: VideoPrivacySetSchema.exactOptional(),
      hasHLSFiles: z.stringbool().exactOptional(),
      hasWebtorrentFiles: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsVideoCommentsFormat = os
  .route({
    method: 'GET',
    path: '/feeds/video-comments.{format}',
    tags: ['Video Feeds'],
    summary: 'List comments on videos',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
      videoId: z.string().exactOptional(),
      accountId: z.string().exactOptional(),
      accountName: z.string().exactOptional(),
      videoChannelId: z.string().exactOptional(),
      videoChannelName: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsVideosFormat = os
  .route({
    method: 'GET',
    path: '/feeds/videos.{format}',
    tags: ['Video Feeds'],
    summary: 'List videos',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
      accountId: z.string().exactOptional(),
      accountName: z.string().exactOptional(),
      videoChannelId: z.string().exactOptional(),
      videoChannelName: z.string().exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
      nsfw: z.enum(['true', 'false']).exactOptional(),
      isLocal: z.stringbool().exactOptional(),
      include: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
        )
        .exactOptional(),
      privacyOneOf: VideoPrivacySetSchema.exactOptional(),
      hasHLSFiles: z.stringbool().exactOptional(),
      hasWebtorrentFiles: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
