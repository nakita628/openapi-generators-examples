import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const topRouter = t.router({
  getTopAnime: t.procedure
    .input(
      v.partial(
        v.object({
          type: AnimeSearchQueryTypeSchema,
          filter: TopAnimeFilterSchema,
          rating: AnimeSearchQueryRatingSchema,
          sfw: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopManga: t.procedure
    .input(
      v.partial(
        v.object({
          type: MangaSearchQueryTypeSchema,
          filter: TopMangaFilterSchema,
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(MangaSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopPeople: t.procedure
    .input(
      v.partial(
        v.object({ page: v.pipe(v.number(), v.integer()), limit: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(PeopleSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopCharacters: t.procedure
    .input(
      v.partial(
        v.object({ page: v.pipe(v.number(), v.integer()), limit: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(CharactersSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopReviews: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          type: TopReviewsTypeEnumSchema,
          preliminary: v.boolean(),
          spoilers: v.boolean(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
