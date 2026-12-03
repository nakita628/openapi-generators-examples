import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiIconsetsV3CategoriesPlatformPlatformLanguageLanguage = os
  .route({
    method: 'GET',
    path: '/api/iconsets/v3/categories?platform={platform}&language={language}',
    summary: 'Categories',
    description:
      'The operation will not return the categories that have less than 10 icons.\nWe need it to test the categories without showing garbage on the production website.',
  })
  .input(
    type({
      platform: type("'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'"),
      language: type(
        "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
      ),
    }),
  )
  .output(
    type({
      'parameters?': type({ 'language?': 'string', 'platform?': 'string' }).describe(
        'copy of the input parameters from the request',
      ),
      'result?': type({ 'categories?': 'unknown[]' }).describe('the result of operation'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIconsetsV3CategoryCategoryCategorySubcategorySubcategoryAmountAmountOffsetOffsetPlatformPlatformLanguageLanguage =
  os
    .route({
      method: 'GET',
      path: '/api/iconsets/v3/category?category={category}&subcategory={subcategory}&amount={amount}&offset={offset}&platform={platform}&language={language}',
      summary: 'By Category',
    })
    .input(
      type({
        category: type('string'),
        subcategory: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        platform: type("'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'"),
        language: type(
          "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
        ),
      }),
    )
    .output(
      type({
        'parameters?': type({
          'amount?': 'number',
          'category?': 'string',
          'language?': 'string',
          'offset?': 'string',
          'platform?': 'string',
          'subcategory?': 'string',
        }).describe('copy of the input parameters from the request'),
        'result?': type({ 'category?': 'unknown[]' }).describe('the result of operation'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIconsetsV3LatestTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguage =
  os
    .route({
      method: 'GET',
      path: '/api/iconsets/v3/latest?term={term}&amount={amount}&offset={offset}&platform={platform}&language={language}',
      summary: 'Latest',
    })
    .input(
      type({
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        platform: type("'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'"),
        language: type(
          "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
        ),
      }),
    )
    .output(
      type({
        'parameters?': type({
          'amount?': 'number',
          'language?': 'string',
          'offset?': 'string',
          'platform?': 'string',
          'term?': 'string',
        }).describe('copy of the input parameters from the request'),
        'result?': type({ 'latest?': 'unknown[]' }).describe('the result of operation'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIconsetsV3SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmount =
  os
    .route({
      method: 'GET',
      path: '/api/iconsets/v3/search?term={term}&amount={amount}&offset={offset}&platform={platform}&language={language}&exact_amount={exact_amount}',
      summary: 'By Keyword v3',
    })
    .input(
      type({
        term: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        exact_amount: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        platform: type("'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'"),
        language: type(
          "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
        ),
      }),
    )
    .output(
      type({
        'parameters?': type({
          'amount?': 'number',
          'language?': 'string',
          'offset?': 'string',
          'platform?': 'string',
          'term?': 'string',
        }).describe('copy of the input parameters from the request'),
        'result?': type({ 'search?': 'unknown[]' }).describe('the result of operation'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIconsetsV3TotalSinceSince = os
  .route({ method: 'GET', path: '/api/iconsets/v3/total?since={since}', summary: 'Totals' })
  .input(type({ since: type('string') }))
  .output(
    type({
      'parameters?': type({ 'since?': 'string' }).describe(
        'copy of the input parameters from the request',
      ),
      'result?': type({ 'total?': 'unknown[]' }).describe('the result of operation'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIconsetsV4SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmount =
  os
    .route({
      method: 'GET',
      path: '/api/iconsets/v4/search?term={term}&amount={amount}&offset={offset}&platform={platform}&language={language}&exact_amount={exact_amount}',
      summary: 'By Keyword v4',
    })
    .input(
      type({
        term: type('string'),
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        platform: type.enumerated(
          'all',
          'ios7',
          'ios11',
          'win8',
          'win10',
          'android',
          'androidL',
          'color',
          'office',
          'ultraviolet',
          'nolan',
          'p1em',
          'dotty',
          'dusk',
          'Dusk_Wired',
          'cotton',
          'doodle',
          'flat_round',
        ),
        language: type(
          "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES' | 'zh-CN' | 'ja-JP'",
        ),
      }),
    )
    .output(
      type({
        'icons?': type('unknown[]').describe('the result of operation'),
        'parameters?': type({
          'amount `50`?': 'string',
          'language?': 'string',
          'offset?': 'string',
          'platform?': 'string',
          'term?': 'string',
        }).describe('copy of the input parameters from the request'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTaskWebFontCollection = os
  .route({ method: 'POST', path: '/api/task/web-font/collection', summary: 'From a Collection' })
  .input(
    type({
      'auth?': type({ hash: type('string').describe('Authorization hash') }),
      'task?': type({
        'arguments?': type({
          collection: type('string').describe('collection identifier'),
          'css_prefix?': type('string').describe(
            'prefix for CSS rules, used to generate LESS/SCSS',
          ),
          'css_rules_case?': type("'lowercase' | 'as_is'").describe('glyph names conversion rule'),
          'css_selector?': type('string').describe(
            'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
          ),
          font_name: type('string').describe('name of iconic webfont'),
        }),
      }),
    }),
  )
  .output(
    type({
      'messages?': 'unknown[]',
      'result?': type({
        'description?': type('string').describe('human readable description'),
        id: type('string').describe('task identifier'),
        'results?': type({ 'zip?': 'string' }),
        status: type('string').describe('task status'),
        type: type('string').describe('task type'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTaskWebFontIcons = os
  .route({ method: 'POST', path: '/api/task/web-font/icons', summary: 'From Separate Icons' })
  .input(
    type({
      'auth?': type({ hash: type('string').describe('Authorization hash') }),
      'task?': type({
        'arguments?': type({
          collection: type('string').describe('collection identifier'),
          'css_prefix?': type('string').describe(
            'prefix for CSS rules, used to generate LESS/SCSS',
          ),
          'css_rules_case?': type("'lowercase' | 'as_is'").describe('glyph names conversion rule'),
          'css_selector?': type('string').describe(
            'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
          ),
          font_name: type('string').describe('name of iconic webfont'),
        }),
      }),
    }),
  )
  .output(
    type({
      'messages?': 'unknown[]',
      'result?': type({
        'description?': type('string').describe('human readable description'),
        id: type('string').describe('task identifier'),
        'results?': type({ 'zip?': 'string' }),
        status: type('string').describe('task status'),
        type: type('string').describe('task type'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
