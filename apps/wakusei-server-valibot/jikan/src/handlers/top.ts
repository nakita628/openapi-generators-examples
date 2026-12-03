import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      type: v.optional(AnimeSearchQueryTypeSchema),
      filter: v.optional(TopAnimeFilterSchema),
      rating: v.optional(AnimeSearchQueryRatingSchema),
      sfw: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      type: v.optional(MangaSearchQueryTypeSchema),
      filter: v.optional(TopMangaFilterSchema),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      type: v.optional(TopReviewsTypeEnumSchema),
      preliminary: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      spoilers: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.intersect([
          v.partial(
            v.object({
              data: v.array(
                v.union([
                  v.intersect([
                    v.partial(v.object({ user: UserMetaSchema })),
                    v.partial(v.object({ anime: AnimeMetaSchema })),
                    AnimeReviewSchema,
                  ]),
                  v.intersect([
                    v.partial(v.object({ user: UserMetaSchema })),
                    v.partial(v.object({ manga: MangaMetaSchema })),
                    MangaReviewSchema,
                  ]),
                ]),
              ),
            }),
          ),
          PaginationSchema,
        ]),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
