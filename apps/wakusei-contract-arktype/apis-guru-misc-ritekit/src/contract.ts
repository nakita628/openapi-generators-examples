import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getV1EmojiAutoEmojify: oc
    .route({
      method: 'GET',
      path: '/v1/emoji/auto-emojify',
      summary: 'Auto-Emojify',
      description: 'Returns text of the post with emoji added',
    })
    .input(type({ text: type('string') })),
  getV1EmojiSuggestions: oc
    .route({
      method: 'GET',
      path: '/v1/emoji/suggestions',
      summary: 'Emoji Suggestions',
      description: 'Returns list of emoji suggestions for a given text of the post',
    })
    .input(type({ text: type('string') })),
  getV1ImagesAnimate: oc
    .route({
      method: 'GET',
      path: '/v1/images/animate',
      summary: 'Animate Image',
      description: 'Returns URL of an animated GIF.',
    })
    .input(type({ url: type('string'), type: type('string') })),
  getV1ImagesLogo: oc
    .route({
      method: 'GET',
      path: '/v1/images/logo',
      summary: 'Company Logo',
      description:
        'Returns a company logo based on website domain. If the logo is not in our database yet, it will be extracted from the site on the fly. White logo background is automatically removed to make the logo look better on color backgrounds.\n\nNote: It is not possible to access our company logo API publicly without authentication. If you wish to do so, you have to create proxy on your own server that calls our API from the server side.',
    })
    .input(type({ domain: type('string') })),
  getV1ImagesQuote: oc
    .route({
      method: 'GET',
      path: '/v1/images/quote',
      summary: 'Text to Image',
      description: 'Returns URL of an image created from text according to given style parameters',
    })
    .input(
      type({
        quote: type('string'),
        author: type('string'),
        fontSize: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        quoteFont: type('string'),
        quoteFontColor: type('string'),
        authorFont: type('string'),
        authorFontColor: type('string'),
        enableHighlight: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        highlightColor: type('string'),
        bgType: type('string'),
        backgroundColor: type('string'),
        gradientType: type('string'),
        gradientColor1: type('string'),
        gradientColor2: type('string'),
        brandLogo: type('string'),
        animation: type('string'),
        'showQuoteMark?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getV1LinkCta: oc.route({
    method: 'GET',
    path: '/v1/link/cta',
    summary: 'List of CTAs',
    description:
      'Returns list of available CTA for current user. Requires each user to authenticate with RiteKit',
  }),
  getV1LinkShortLink: oc
    .route({
      method: 'GET',
      path: '/v1/link/short-link',
      summary: 'Shorten Link',
      description: 'Returns a shorten link with a given CTA.',
    })
    .input(
      type({
        url: type('string'),
        cta: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getV1SearchTrending: oc
    .route({
      method: 'GET',
      path: '/v1/search/trending',
      summary: 'Trending Hashtags',
      description: 'Returns list of hashtags currently trending on Twitter',
    })
    .input(
      type({
        'green?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'latin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getV1StatsAutoHashtag: oc
    .route({
      method: 'GET',
      path: '/v1/stats/auto-hashtag',
      summary: 'Auto-Hashtag',
      description: 'Returns auto-hashtagged text of the post.',
    })
    .input(
      type({
        post: type('string'),
        'maxHashtags?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'hashtagPosition?': type('string'),
      }),
    ),
  getV1StatsHashtagSuggestions: oc
    .route({
      method: 'GET',
      path: '/v1/stats/hashtag-suggestions',
      summary: 'Hashtag Suggestions',
      description:
        'Returns list of hashtag suggestions for a single-word topic or a shorter text up to 1000 characters. Takes into account both semantic relevancy and real-time hashtag popularity.',
    })
    .input(type({ text: type('string') })),
  getV1StatsHistoryHashtag: oc
    .route({
      method: 'GET',
      path: '/v1/stats/history/{hashtag}',
      summary: 'Hashtag History',
      description: 'Returns historical stats for a given hashtag from the last 30 days',
    })
    .input(type({ hashtag: type('string') })),
  getV1StatsMultipleHashtags: oc
    .route({
      method: 'GET',
      path: '/v1/stats/multiple-hashtags',
      summary: 'Hashtag Stats',
      description: 'Returns real-time stats for up to 100 hashtags (updated hourly).',
    })
    .input(
      type({
        tags: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ),
      }),
    ),
  getV2InstagramHashtagsCleaner: oc
    .route({
      method: 'GET',
      path: '/v2/instagram/hashtags-cleaner',
      summary: 'Hashtags cleaner',
      description: 'Remove banned hashtags before posting to Instagram',
    })
    .input(type({ post: type('string') })),
}
