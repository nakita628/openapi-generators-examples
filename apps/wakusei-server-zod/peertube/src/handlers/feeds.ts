import { os } from '@orpc/server'
import * as z from 'zod'
import { PodcastChaptersSchema, VideoPrivacySetSchema } from '../components'

export const getFeedsVideoCommentsFormat = os
  .route({
    method: 'GET',
    path: '/feeds/video-comments.{format}',
    tags: ['Video Feeds'],
    summary: 'Comments on videos feeds',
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
      isLocal: z.stringbool().exactOptional(),
      onLocalVideo: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsVideosFormat = os
  .route({
    method: 'GET',
    path: '/feeds/videos.{format}',
    tags: ['Video Feeds'],
    summary: 'Common videos feeds',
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
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ]),
        )
        .exactOptional(),
      privacyOneOf: VideoPrivacySetSchema.exactOptional(),
      hasHLSFiles: z.stringbool().exactOptional(),
      hasWebVideoFiles: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsSubscriptionsFormat = os
  .route({
    method: 'GET',
    path: '/feeds/subscriptions.{format}',
    tags: ['Video Feeds'],
    summary: 'Videos of subscriptions feeds',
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
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ]),
        )
        .exactOptional(),
      privacyOneOf: VideoPrivacySetSchema.exactOptional(),
      hasHLSFiles: z.stringbool().exactOptional(),
      hasWebVideoFiles: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsPodcastVideosXml = os
  .route({
    method: 'GET',
    path: '/feeds/podcast/videos.xml',
    tags: ['Video Feeds'],
    summary: 'Videos podcast feed',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      videoChannelId: z.string().exactOptional(),
      playlistId: z.string().exactOptional(),
      enclosurePreference: z.enum(['video-only', 'audio-only']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedsPodcastVideoChaptersJson = os
  .route({
    method: 'GET',
    path: '/feeds/podcast/video-chapters.json',
    tags: ['Video Feeds'],
    summary: 'Video chapters of podcast feeds',
    description:
      '**PeerTube >= 9.0** Chapters of a video in the Podcasting 2.0 JSON format, referenced by the `podcast:chapters` tag of podcast feed items.\nSee https://podcasting2.org/docs/podcast-namespace/tags/chapters\n',
    successDescription: 'successful operation',
  })
  .input(z.object({ videoId: z.string() }))
  .output(PodcastChaptersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
