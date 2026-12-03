import { os } from '@orpc/server'
import * as v from 'valibot'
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
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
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
      hasWebtorrentFiles: v.optional(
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
    v.object({
      format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
      videoId: v.optional(v.string()),
      accountId: v.optional(v.string()),
      accountName: v.optional(v.string()),
      videoChannelId: v.optional(v.string()),
      videoChannelName: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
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
      hasWebtorrentFiles: v.optional(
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
