import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnimeMetaSchema,
  AnimeReviewSchema,
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryTypeSchema,
  AnimeSearchSchema,
  CharactersSearchSchema,
  MangaMetaSchema,
  MangaReviewSchema,
  MangaSearchQueryTypeSchema,
  MangaSearchSchema,
  PaginationSchema,
  PeopleSearchSchema,
  TopAnimeFilterSchema,
  TopMangaFilterSchema,
  TopReviewsTypeEnumSchema,
  UserMetaSchema,
} from '../components'

export const getTopAnime = os
  .route({
    method: 'GET',
    path: '/top/anime',
    tags: ['top'],
    successDescription: 'Returns top anime',
  })
  .input(
    z.object({
      type: AnimeSearchQueryTypeSchema.exactOptional(),
      filter: TopAnimeFilterSchema.exactOptional(),
      rating: AnimeSearchQueryRatingSchema.exactOptional(),
      sfw: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AnimeSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopManga = os
  .route({
    method: 'GET',
    path: '/top/manga',
    tags: ['top'],
    successDescription: 'Returns top manga',
  })
  .input(
    z.object({
      type: MangaSearchQueryTypeSchema.exactOptional(),
      filter: TopMangaFilterSchema.exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(MangaSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopPeople = os
  .route({
    method: 'GET',
    path: '/top/people',
    tags: ['top'],
    successDescription: 'Returns top people',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PeopleSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopCharacters = os
  .route({
    method: 'GET',
    path: '/top/characters',
    tags: ['top'],
    successDescription: 'Returns top characters',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(CharactersSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopReviews = os
  .route({
    method: 'GET',
    path: '/top/reviews',
    tags: ['top'],
    successDescription: 'Returns top reviews',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      type: TopReviewsTypeEnumSchema.exactOptional(),
      preliminary: z.stringbool().exactOptional(),
      spoilers: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .intersection(
          z.object({
            data: z
              .array(
                z.union([
                  z.intersection(
                    z.intersection(
                      z.object({ user: UserMetaSchema.exactOptional() }),
                      z.object({ anime: AnimeMetaSchema.exactOptional() }),
                    ),
                    AnimeReviewSchema,
                  ),
                  z.intersection(
                    z.intersection(
                      z.object({ user: UserMetaSchema.exactOptional() }),
                      z.object({ manga: MangaMetaSchema.exactOptional() }),
                    ),
                    MangaReviewSchema,
                  ),
                ]),
              )
              .exactOptional(),
          }),
          PaginationSchema,
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
