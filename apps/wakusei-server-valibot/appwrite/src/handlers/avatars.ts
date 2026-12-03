import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAvatarsBrowsersCode = os
  .route({
    method: 'GET',
    path: '/avatars/browsers/{code}',
    tags: ['avatars'],
    summary: 'Get browser icon',
    description:
      'You can use this endpoint to show different browser icons to your users. The code argument receives the browser code as it appears in your user [GET /account/sessions](https://appwrite.io/docs/references/cloud/client-web/account#getSessions) endpoint. Use width, height and quality arguments to change the output settings.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.',
    successDescription: 'Image',
  })
  .input(
    v.object({
      code: v.picklist([
        'aa',
        'an',
        'ch',
        'ci',
        'cm',
        'cr',
        'ff',
        'sf',
        'mf',
        'ps',
        'oi',
        'om',
        'op',
        'on',
      ]),
      width: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      quality: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAvatarsCreditCardsCode = os
  .route({
    method: 'GET',
    path: '/avatars/credit-cards/{code}',
    tags: ['avatars'],
    summary: 'Get credit card icon',
    description:
      'The credit card endpoint will return you the icon of the credit card provider you need. Use width, height and quality arguments to change the output settings.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n',
    successDescription: 'Image',
  })
  .input(
    v.object({
      code: v.picklist([
        'amex',
        'argencard',
        'cabal',
        'cencosud',
        'diners',
        'discover',
        'elo',
        'hipercard',
        'jcb',
        'mastercard',
        'naranja',
        'targeta-shopping',
        'unionpay',
        'visa',
        'mir',
        'maestro',
        'rupay',
      ]),
      width: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      quality: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAvatarsFavicon = os
  .route({
    method: 'GET',
    path: '/avatars/favicon',
    tags: ['avatars'],
    summary: 'Get favicon',
    description:
      'Use this endpoint to fetch the favorite icon (AKA favicon) of any remote website URL.\n\nThis endpoint does not follow HTTP redirects.',
    successDescription: 'Image',
  })
  .input(v.object({ url: v.pipe(v.string(), v.url()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAvatarsFlagsCode = os
  .route({
    method: 'GET',
    path: '/avatars/flags/{code}',
    tags: ['avatars'],
    summary: 'Get country flag',
    description:
      'You can use this endpoint to show different country flags icons to your users. The code argument receives the 2 letter country code. Use width, height and quality arguments to change the output settings. Country codes follow the [ISO 3166-1](https://en.wikipedia.org/wiki/ISO_3166-1) standard.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n',
    successDescription: 'Image',
  })
  .input(
    v.object({
      code: v.picklist([
        'af',
        'ao',
        'al',
        'ad',
        'ae',
        'ar',
        'am',
        'ag',
        'au',
        'at',
        'az',
        'bi',
        'be',
        'bj',
        'bf',
        'bd',
        'bg',
        'bh',
        'bs',
        'ba',
        'by',
        'bz',
        'bo',
        'br',
        'bb',
        'bn',
        'bt',
        'bw',
        'cf',
        'ca',
        'ch',
        'cl',
        'cn',
        'ci',
        'cm',
        'cd',
        'cg',
        'co',
        'km',
        'cv',
        'cr',
        'cu',
        'cy',
        'cz',
        'de',
        'dj',
        'dm',
        'dk',
        'do',
        'dz',
        'ec',
        'eg',
        'er',
        'es',
        'ee',
        'et',
        'fi',
        'fj',
        'fr',
        'fm',
        'ga',
        'gb',
        'ge',
        'gh',
        'gn',
        'gm',
        'gw',
        'gq',
        'gr',
        'gd',
        'gt',
        'gy',
        'hn',
        'hr',
        'ht',
        'hu',
        'id',
        'in',
        'ie',
        'ir',
        'iq',
        'is',
        'il',
        'it',
        'jm',
        'jo',
        'jp',
        'kz',
        'ke',
        'kg',
        'kh',
        'ki',
        'kn',
        'kr',
        'kw',
        'la',
        'lb',
        'lr',
        'ly',
        'lc',
        'li',
        'lk',
        'ls',
        'lt',
        'lu',
        'lv',
        'ma',
        'mc',
        'md',
        'mg',
        'mv',
        'mx',
        'mh',
        'mk',
        'ml',
        'mt',
        'mm',
        'me',
        'mn',
        'mz',
        'mr',
        'mu',
        'mw',
        'my',
        'na',
        'ne',
        'ng',
        'ni',
        'nl',
        'no',
        'np',
        'nr',
        'nz',
        'om',
        'pk',
        'pa',
        'pe',
        'ph',
        'pw',
        'pg',
        'pl',
        'pf',
        'kp',
        'pt',
        'py',
        'qa',
        'ro',
        'ru',
        'rw',
        'sa',
        'sd',
        'sn',
        'sg',
        'sb',
        'sl',
        'sv',
        'sm',
        'so',
        'rs',
        'ss',
        'st',
        'sr',
        'sk',
        'si',
        'se',
        'sz',
        'sc',
        'sy',
        'td',
        'tg',
        'th',
        'tj',
        'tm',
        'tl',
        'to',
        'tt',
        'tn',
        'tr',
        'tv',
        'tz',
        'ug',
        'ua',
        'uy',
        'us',
        'uz',
        'va',
        'vc',
        've',
        'vn',
        'vu',
        'ws',
        'ye',
        'za',
        'zm',
        'zw',
      ]),
      width: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      quality: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAvatarsImage = os
  .route({
    method: 'GET',
    path: '/avatars/image',
    tags: ['avatars'],
    summary: 'Get image from URL',
    description:
      'Use this endpoint to fetch a remote image URL and crop it to any image size you want. This endpoint is very useful if you need to crop and display remote images in your app or in case you want to make sure a 3rd party image is properly served using a TLS protocol.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 400x400px.\n\nThis endpoint does not follow HTTP redirects.',
    successDescription: 'Image',
  })
  .input(
    v.object({
      url: v.pipe(v.string(), v.url()),
      width: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '400',
          ),
          v.metadata({ default: 400 }),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '400',
          ),
          v.metadata({ default: 400 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAvatarsInitials = os
  .route({
    method: 'GET',
    path: '/avatars/initials',
    tags: ['avatars'],
    summary: 'Get user initials',
    description:
      "Use this endpoint to show your user initials avatar icon on your website or app. By default, this route will try to print your logged-in user name or email initials. You can also overwrite the user name if you pass the 'name' parameter. If no name is given and no user is logged, an empty avatar will be returned.\n\nYou can use the color and background params to change the avatar colors. By default, a random theme will be selected. The random theme will persist for the user's initials when reloading the same theme will always return for the same initials.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n",
    successDescription: 'Image',
  })
  .input(
    v.object({
      name: v.optional(v.optional(v.string(), '')),
      width: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
      ),
      background: v.optional(v.optional(v.string(), '')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAvatarsQr = os
  .route({
    method: 'GET',
    path: '/avatars/qr',
    tags: ['avatars'],
    summary: 'Get QR code',
    description:
      'Converts a given plain text to a QR code image. You can use the query parameters to change the size and style of the resulting image.\n',
    successDescription: 'Image',
  })
  .input(
    v.object({
      text: v.string(),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '400',
          ),
          v.metadata({ default: 400 }),
        ),
      ),
      margin: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      download: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
