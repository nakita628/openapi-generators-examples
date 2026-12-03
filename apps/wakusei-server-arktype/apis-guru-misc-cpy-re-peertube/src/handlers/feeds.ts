import { os } from '@orpc/server'
import { type } from 'arktype'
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
        .to('0 | 1 | 2 | 4 | 8'),
      'privacyOneOf?': VideoPrivacySetSchema,
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebtorrentFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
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
    type({
      format: type("'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'"),
      'videoId?': type('string'),
      'accountId?': type('string'),
      'accountName?': type('string'),
      'videoChannelId?': type('string'),
      'videoChannelName?': type('string'),
    }),
  )
  .output(type({}))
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
        .to('0 | 1 | 2 | 4 | 8'),
      'privacyOneOf?': VideoPrivacySetSchema,
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebtorrentFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
