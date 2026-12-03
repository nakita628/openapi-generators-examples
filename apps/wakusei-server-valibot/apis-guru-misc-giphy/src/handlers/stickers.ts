import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ tag: v.optional(v.string()), rating: v.optional(v.string()) }))
  .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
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
    v.object({
      q: v.string(),
      limit: v.optional(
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      offset: v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      rating: v.optional(v.string()),
      lang: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
    ),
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
  .input(v.object({ s: v.string() }))
  .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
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
    v.object({
      limit: v.optional(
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      offset: v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      rating: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
