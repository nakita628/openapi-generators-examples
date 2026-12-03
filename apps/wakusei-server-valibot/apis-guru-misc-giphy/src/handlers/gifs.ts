import { os } from '@orpc/server'
import * as v from 'valibot'
import { GifSchema, MetaSchema, PaginationSchema } from '../components'

export const getGifs = os
  .route({
    method: 'GET',
    path: '/gifs',
    tags: ['gifs'],
    summary: 'Get GIFs by ID',
    description: 'A multiget version of the get GIF by ID endpoint.\n',
  })
  .input(v.object({ ids: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({ data: v.array(GifSchema), meta: MetaSchema, pagination: PaginationSchema }),
    ),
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
  .input(v.object({ tag: v.optional(v.string()), rating: v.optional(v.string()) }))
  .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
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

export const getGifsTranslate = os
  .route({
    method: 'GET',
    path: '/gifs/translate',
    tags: ['gifs'],
    summary: 'Translate phrase to GIF',
    description:
      'The translate API draws on search, but uses the GIPHY `special sauce` to handle translating from one vocabulary to another. In this case, words and phrases to GIF\n',
  })
  .input(v.object({ s: v.string() }))
  .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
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

export const getGifsGifId = os
  .route({
    method: 'GET',
    path: '/gifs/{gifId}',
    tags: ['gifs'],
    summary: 'Get GIF by Id',
    description: "Returns a GIF given that GIF's unique ID\n",
  })
  .input(
    v.object({
      gifId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.partial(v.object({ data: GifSchema, meta: MetaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
