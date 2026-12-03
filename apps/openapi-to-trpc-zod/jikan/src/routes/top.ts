import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const topRouter = t.router({
  getTopAnime: t.procedure
    .input(
      z.object({
        type: AnimeSearchQueryTypeSchema.exactOptional(),
        filter: TopAnimeFilterSchema.exactOptional(),
        rating: AnimeSearchQueryRatingSchema.exactOptional(),
        sfw: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopManga: t.procedure
    .input(
      z.object({
        type: MangaSearchQueryTypeSchema.exactOptional(),
        filter: TopMangaFilterSchema.exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(MangaSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopPeople: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(PeopleSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopCharacters: t.procedure
    .input(z.object({ page: z.int().exactOptional(), limit: z.int().exactOptional() }))
    .output(CharactersSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopReviews: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        type: TopReviewsTypeEnumSchema.exactOptional(),
        preliminary: z.boolean().exactOptional(),
        spoilers: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
