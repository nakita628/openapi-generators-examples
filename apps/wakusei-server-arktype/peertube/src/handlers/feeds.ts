import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      format: type("'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'"),
      'videoId?': type('string'),
      'accountId?': type('string'),
      'accountName?': type('string'),
      'videoChannelId?': type('string'),
      'videoChannelName?': type('string'),
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onLocalVideo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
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
    type({
      format: type("'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'"),
      'accountId?': type('string'),
      'accountName?': type('string'),
      'videoChannelId?': type('string'),
      'videoChannelName?': type('string'),
      'sort?': type('string'),
      'nsfw?': type("'true' | 'false'"),
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
      'privacyOneOf?': VideoPrivacySetSchema,
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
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
    type({
      format: type("'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'"),
      accountId: type('string'),
      token: type('string'),
      'sort?': type('string'),
      'nsfw?': type("'true' | 'false'"),
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
      'privacyOneOf?': VideoPrivacySetSchema,
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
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
    type({
      'videoChannelId?': type('string'),
      'playlistId?': type('string'),
      'enclosurePreference?': type("'video-only' | 'audio-only'"),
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
  .input(type({ videoId: type('string') }))
  .output(PodcastChaptersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
