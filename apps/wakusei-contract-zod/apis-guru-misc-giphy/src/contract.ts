import { oc } from '@orpc/contract'
import * as z from 'zod'
import { GifSchema, MetaSchema, PaginationSchema } from './components'

export const contract = {
  getGifs: oc
    .route({
      method: 'GET',
      path: '/gifs',
      tags: ['gifs'],
      summary: 'Get GIFs by ID',
      description: 'A multiget version of the get GIF by ID endpoint.\n',
    })
    .input(z.object({ ids: z.string().exactOptional() }))
    .output(
      z.object({
        data: z.array(GifSchema).exactOptional(),
        meta: MetaSchema.exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  getGifsRandom: oc
    .route({
      method: 'GET',
      path: '/gifs/random',
      tags: ['gifs'],
      summary: 'Random GIF',
      description:
        'Returns a random GIF, limited by tag. Excluding the tag parameter will return a random GIF from the GIPHY catalog.\n',
    })
    .input(z.object({ tag: z.string().exactOptional(), rating: z.string().exactOptional() }))
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() })),
  getGifsSearch: oc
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
      z.object({
        q: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getGifsTranslate: oc
    .route({
      method: 'GET',
      path: '/gifs/translate',
      tags: ['gifs'],
      summary: 'Translate phrase to GIF',
      description:
        'The translate API draws on search, but uses the GIPHY `special sauce` to handle translating from one vocabulary to another. In this case, words and phrases to GIF\n',
    })
    .input(z.object({ s: z.string() }))
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() })),
  getGifsTrending: oc
    .route({
      method: 'GET',
      path: '/gifs/trending',
      tags: ['gifs'],
      summary: 'Trending GIFs',
      description:
        'Fetch GIFs currently trending online. Hand curated by the GIPHY editorial team.  The data returned mirrors the GIFs showcased on the GIPHY homepage. Returns 25 results by default.\n',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getGifsGifId: oc
    .route({
      method: 'GET',
      path: '/gifs/{gifId}',
      tags: ['gifs'],
      summary: 'Get GIF by Id',
      description: "Returns a GIF given that GIF's unique ID\n",
    })
    .input(
      z.object({
        gifId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() })),
  getStickersRandom: oc
    .route({
      method: 'GET',
      path: '/stickers/random',
      tags: ['stickers'],
      summary: 'Random Sticker',
      description:
        'Returns a random GIF, limited by tag. Excluding the tag parameter will return a random GIF from the GIPHY catalog.\n',
    })
    .input(z.object({ tag: z.string().exactOptional(), rating: z.string().exactOptional() }))
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() })),
  getStickersSearch: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getStickersTranslate: oc
    .route({
      method: 'GET',
      path: '/stickers/translate',
      tags: ['stickers'],
      summary: 'Translate phrase to Sticker',
      description:
        'The translate API draws on search, but uses the GIPHY `special sauce` to handle translating from one vocabulary to another. In this case, words and phrases to GIFs.\n',
    })
    .input(z.object({ s: z.string() }))
    .output(z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() })),
  getStickersTrending: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
}
