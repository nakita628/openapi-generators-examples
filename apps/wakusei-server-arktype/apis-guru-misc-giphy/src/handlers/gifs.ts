import { os } from '@orpc/server'
import { type } from 'arktype'
import { GifSchema, MetaSchema, PaginationSchema } from '../components'

export const getGifs = os
  .route({
    method: 'GET',
    path: '/gifs',
    tags: ['gifs'],
    summary: 'Get GIFs by ID',
    description: 'A multiget version of the get GIF by ID endpoint.\n',
  })
  .input(type({ 'ids?': type('string') }))
  .output(
    type({
      'data?': type(GifSchema).array(),
      'meta?': MetaSchema,
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGifsRandom = os
  .route({
    method: 'GET',
    path: '/gifs/random',
    tags: ['gifs'],
    summary: 'Random GIF',
    description:
      'Returns a random GIF, limited by tag. Excluding the tag parameter will return a random GIF from the GIPHY catalog.\n',
  })
  .input(type({ 'tag?': type('string'), 'rating?': type('string') }))
  .output(type({ 'data?': GifSchema, 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGifsSearch = os
  .route({
    method: 'GET',
    path: '/gifs/search',
    tags: ['gifs'],
    summary: 'Search GIFs',
    description:
      'Search all GIPHY GIFs for a word or phrase. Punctuation will be stripped and ignored.  Use a plus or url encode for phrases. Example paul+rudd, ryan+gosling or american+psycho.\n',
    successDescription: 'Search results',
  })
  .input(
    type({
      q: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rating?': type('string'),
      'lang?': type('string'),
    }),
  )
  .output(
    type({
      'data?': type(GifSchema).array(),
      'meta?': MetaSchema,
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGifsTranslate = os
  .route({
    method: 'GET',
    path: '/gifs/translate',
    tags: ['gifs'],
    summary: 'Translate phrase to GIF',
    description:
      'The translate API draws on search, but uses the GIPHY `special sauce` to handle translating from one vocabulary to another. In this case, words and phrases to GIF\n',
  })
  .input(type({ s: type('string') }))
  .output(type({ 'data?': GifSchema, 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGifsTrending = os
  .route({
    method: 'GET',
    path: '/gifs/trending',
    tags: ['gifs'],
    summary: 'Trending GIFs',
    description:
      'Fetch GIFs currently trending online. Hand curated by the GIPHY editorial team.  The data returned mirrors the GIFs showcased on the GIPHY homepage. Returns 25 results by default.\n',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rating?': type('string'),
    }),
  )
  .output(
    type({
      'data?': type(GifSchema).array(),
      'meta?': MetaSchema,
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGifsGifId = os
  .route({
    method: 'GET',
    path: '/gifs/{gifId}',
    tags: ['gifs'],
    summary: 'Get GIF by Id',
    description: "Returns a GIF given that GIF's unique ID\n",
  })
  .input(
    type({
      gifId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type({ 'data?': GifSchema, 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
