import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1EmojiAutoEmojify = os
  .route({
    method: 'GET',
    path: '/v1/emoji/auto-emojify',
    summary: 'Auto-Emojify',
    description: 'Returns text of the post with emoji added',
  })
  .input(z.object({ text: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmojiSuggestions = os
  .route({
    method: 'GET',
    path: '/v1/emoji/suggestions',
    summary: 'Emoji Suggestions',
    description: 'Returns list of emoji suggestions for a given text of the post',
  })
  .input(z.object({ text: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImagesAnimate = os
  .route({
    method: 'GET',
    path: '/v1/images/animate',
    summary: 'Animate Image',
    description: 'Returns URL of an animated GIF.',
  })
  .input(z.object({ url: z.string(), type: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImagesLogo = os
  .route({
    method: 'GET',
    path: '/v1/images/logo',
    summary: 'Company Logo',
    description:
      'Returns a company logo based on website domain. If the logo is not in our database yet, it will be extracted from the site on the fly. White logo background is automatically removed to make the logo look better on color backgrounds.\n\nNote: It is not possible to access our company logo API publicly without authentication. If you wish to do so, you have to create proxy on your own server that calls our API from the server side.',
  })
  .input(z.object({ domain: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImagesQuote = os
  .route({
    method: 'GET',
    path: '/v1/images/quote',
    summary: 'Text to Image',
    description: 'Returns URL of an image created from text according to given style parameters',
  })
  .input(
    z.object({
      quote: z.string(),
      author: z.string(),
      fontSize: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      quoteFont: z.string(),
      quoteFontColor: z.string(),
      authorFont: z.string(),
      authorFontColor: z.string(),
      enableHighlight: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      highlightColor: z.string(),
      bgType: z.string(),
      backgroundColor: z.string(),
      gradientType: z.string(),
      gradientColor1: z.string(),
      gradientColor2: z.string(),
      brandLogo: z.string(),
      animation: z.string(),
      showQuoteMark: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      url: z.string(),
      cta: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ green: z.stringbool().exactOptional(), latin: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StatsAutoHashtag = os
  .route({
    method: 'GET',
    path: '/v1/stats/auto-hashtag',
    summary: 'Auto-Hashtag',
    description: 'Returns auto-hashtagged text of the post.',
  })
  .input(
    z.object({
      post: z.string(),
      maxHashtags: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(2)
        .exactOptional(),
      hashtagPosition: z.string().default('auto').exactOptional(),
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
  .input(z.object({ text: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StatsHistoryHashtag = os
  .route({
    method: 'GET',
    path: '/v1/stats/history/{hashtag}',
    summary: 'Hashtag History',
    description: 'Returns historical stats for a given hashtag from the last 30 days',
  })
  .input(z.object({ hashtag: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StatsMultipleHashtags = os
  .route({
    method: 'GET',
    path: '/v1/stats/multiple-hashtags',
    summary: 'Hashtag Stats',
    description: 'Returns real-time stats for up to 100 hashtags (updated hourly).',
  })
  .input(
    z.object({
      tags: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
