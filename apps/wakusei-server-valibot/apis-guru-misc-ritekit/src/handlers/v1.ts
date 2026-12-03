import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV1EmojiAutoEmojify = os
  .route({
    method: 'GET',
    path: '/v1/emoji/auto-emojify',
    summary: 'Auto-Emojify',
    description: 'Returns text of the post with emoji added',
  })
  .input(v.object({ text: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmojiSuggestions = os
  .route({
    method: 'GET',
    path: '/v1/emoji/suggestions',
    summary: 'Emoji Suggestions',
    description: 'Returns list of emoji suggestions for a given text of the post',
  })
  .input(v.object({ text: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImagesAnimate = os
  .route({
    method: 'GET',
    path: '/v1/images/animate',
    summary: 'Animate Image',
    description: 'Returns URL of an animated GIF.',
  })
  .input(v.object({ url: v.string(), type: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImagesLogo = os
  .route({
    method: 'GET',
    path: '/v1/images/logo',
    summary: 'Company Logo',
    description:
      'Returns a company logo based on website domain. If the logo is not in our database yet, it will be extracted from the site on the fly. White logo background is automatically removed to make the logo look better on color backgrounds.\n\nNote: It is not possible to access our company logo API publicly without authentication. If you wish to do so, you have to create proxy on your own server that calls our API from the server side.',
  })
  .input(v.object({ domain: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImagesQuote = os
  .route({
    method: 'GET',
    path: '/v1/images/quote',
    summary: 'Text to Image',
    description: 'Returns URL of an image created from text according to given style parameters',
  })
  .input(
    v.object({
      quote: v.string(),
      author: v.string(),
      fontSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      quoteFont: v.string(),
      quoteFontColor: v.string(),
      authorFont: v.string(),
      authorFontColor: v.string(),
      enableHighlight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      highlightColor: v.string(),
      bgType: v.string(),
      backgroundColor: v.string(),
      gradientType: v.string(),
      gradientColor1: v.string(),
      gradientColor2: v.string(),
      brandLogo: v.string(),
      animation: v.string(),
      showQuoteMark: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LinkCta = os
  .route({
    method: 'GET',
    path: '/v1/link/cta',
    summary: 'List of CTAs',
    description:
      'Returns list of available CTA for current user. Requires each user to authenticate with RiteKit',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LinkShortLink = os
  .route({
    method: 'GET',
    path: '/v1/link/short-link',
    summary: 'Shorten Link',
    description: 'Returns a shorten link with a given CTA.',
  })
  .input(
    v.object({
      url: v.string(),
      cta: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SearchTrending = os
  .route({
    method: 'GET',
    path: '/v1/search/trending',
    summary: 'Trending Hashtags',
    description: 'Returns list of hashtags currently trending on Twitter',
  })
  .input(
    v.object({
      green: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      latin: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StatsAutoHashtag = os
  .route({
    method: 'GET',
    path: '/v1/stats/auto-hashtag',
    summary: 'Auto-Hashtag',
    description: 'Returns auto-hashtagged text of the post.',
  })
  .input(
    v.object({
      post: v.string(),
      maxHashtags: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
      ),
      hashtagPosition: v.optional(v.optional(v.string(), 'auto')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StatsHashtagSuggestions = os
  .route({
    method: 'GET',
    path: '/v1/stats/hashtag-suggestions',
    summary: 'Hashtag Suggestions',
    description:
      'Returns list of hashtag suggestions for a single-word topic or a shorter text up to 1000 characters. Takes into account both semantic relevancy and real-time hashtag popularity.',
  })
  .input(v.object({ text: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StatsHistoryHashtag = os
  .route({
    method: 'GET',
    path: '/v1/stats/history/{hashtag}',
    summary: 'Hashtag History',
    description: 'Returns historical stats for a given hashtag from the last 30 days',
  })
  .input(v.object({ hashtag: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StatsMultipleHashtags = os
  .route({
    method: 'GET',
    path: '/v1/stats/multiple-hashtags',
    summary: 'Hashtag Stats',
    description: 'Returns real-time stats for up to 100 hashtags (updated hourly).',
  })
  .input(
    v.object({
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
