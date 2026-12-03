import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
      videoId: v.optional(v.string()),
      accountId: v.optional(v.string()),
      accountName: v.optional(v.string()),
      videoChannelId: v.optional(v.string()),
      videoChannelName: v.optional(v.string()),
      isLocal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      onLocalVideo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
      accountId: v.optional(v.string()),
      accountName: v.optional(v.string()),
      videoChannelId: v.optional(v.string()),
      videoChannelName: v.optional(v.string()),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      nsfw: v.optional(v.picklist(['true', 'false'])),
      isLocal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(8),
            v.literal(16),
            v.literal(32),
          ]),
        ),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebVideoFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
      accountId: v.string(),
      token: v.string(),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      nsfw: v.optional(v.picklist(['true', 'false'])),
      isLocal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(8),
            v.literal(16),
            v.literal(32),
          ]),
        ),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebVideoFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      videoChannelId: v.optional(v.string()),
      playlistId: v.optional(v.string()),
      enclosurePreference: v.optional(v.picklist(['video-only', 'audio-only'])),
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
  .input(v.object({ videoId: v.string() }))
  .output(PodcastChaptersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
