import { os } from '@orpc/server'
import { type } from 'arktype'
import { GifSchema, MetaSchema, PaginationSchema } from '../components'

export const getStickersRandom = os
  .route({
    method: 'GET',
    path: '/stickers/random',
    tags: ['stickers'],
    summary: 'Random Sticker',
    description:
      'Returns a random GIF, limited by tag. Excluding the tag parameter will return a random GIF from the GIPHY catalog.\n',
  })
  .input(type({ 'tag?': type('string'), 'rating?': type('string') }))
  .output(type({ 'data?': GifSchema, 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStickersSearch = os
  .route({
    method: 'GET',
    path: '/stickers/search',
    tags: ['stickers'],
    summary: 'Search Stickers',
    description:
      'Replicates the functionality and requirements of the classic GIPHY search, but returns animated stickers rather than GIFs.\n',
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

export const getStickersTranslate = os
  .route({
    method: 'GET',
    path: '/stickers/translate',
    tags: ['stickers'],
    summary: 'Translate phrase to Sticker',
    description:
      'The translate API draws on search, but uses the GIPHY `special sauce` to handle translating from one vocabulary to another. In this case, words and phrases to GIFs.\n',
  })
  .input(type({ s: type('string') }))
  .output(type({ 'data?': GifSchema, 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStickersTrending = os
  .route({
    method: 'GET',
    path: '/stickers/trending',
    tags: ['stickers'],
    summary: 'Trending Stickers',
    description:
      'Fetch Stickers currently trending online. Hand curated by the GIPHY editorial team. Returns 25 results by default.\n',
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
