import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ tag: z.string().exactOptional(), rating: z.string().exactOptional() }))
  .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }))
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
    z.object({
      q: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(25)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      rating: z.string().exactOptional(),
      lang: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(GifSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
      pagination: PaginationSchema.exactOptional(),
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
  .input(z.object({ s: z.string() }))
  .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(25)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      rating: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(GifSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
