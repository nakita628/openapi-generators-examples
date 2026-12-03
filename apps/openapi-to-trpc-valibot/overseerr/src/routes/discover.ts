import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GenreSchema,
  MovieResultSchema,
  NetworkSchema,
  PersonResultSchema,
  ProductionCompanySchema,
  SpokenLanguageSchema,
  TvResultSchema,
} from '../components'

const t = initTRPC.create()

export const discoverRouter = t.router({
  getDiscoverMovies: t.procedure
    .input(
      v.object({
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
        genre: v.optional(v.pipe(v.string(), v.metadata({ examples: [18] }))),
        studio: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1,2'] }))),
        sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['popularity.desc'] }))),
        primaryReleaseDateGte: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2022-01-01'] })),
        ),
        primaryReleaseDateLte: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2023-01-01'] })),
        ),
        withRuntimeGte: v.optional(v.pipe(v.number(), v.metadata({ examples: [60] }))),
        withRuntimeLte: v.optional(v.pipe(v.number(), v.metadata({ examples: [120] }))),
        voteAverageGte: v.optional(v.pipe(v.number(), v.metadata({ examples: [7] }))),
        voteAverageLte: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        voteCountGte: v.optional(v.pipe(v.number(), v.metadata({ examples: [7] }))),
        voteCountLte: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        watchRegion: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        watchProviders: v.optional(v.pipe(v.string(), v.metadata({ examples: ['8|9'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(MovieResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesGenreGenreId: t.procedure
    .input(
      v.object({
        genreId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          genre: GenreSchema,
          results: v.array(MovieResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesLanguageLanguage: t.procedure
    .input(
      v.object({
        language: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          language: SpokenLanguageSchema,
          results: v.array(MovieResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesStudioStudioId: t.procedure
    .input(
      v.object({
        studioId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          studio: ProductionCompanySchema,
          results: v.array(MovieResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesUpcoming: t.procedure
    .input(
      v.object({
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(MovieResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTv: t.procedure
    .input(
      v.object({
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
        genre: v.optional(v.pipe(v.string(), v.metadata({ examples: [18] }))),
        network: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1,2'] }))),
        sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['popularity.desc'] }))),
        firstAirDateGte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2022-01-01'] }))),
        firstAirDateLte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-01'] }))),
        withRuntimeGte: v.optional(v.pipe(v.number(), v.metadata({ examples: [60] }))),
        withRuntimeLte: v.optional(v.pipe(v.number(), v.metadata({ examples: [120] }))),
        voteAverageGte: v.optional(v.pipe(v.number(), v.metadata({ examples: [7] }))),
        voteAverageLte: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        voteCountGte: v.optional(v.pipe(v.number(), v.metadata({ examples: [7] }))),
        voteCountLte: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        watchRegion: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        watchProviders: v.optional(v.pipe(v.string(), v.metadata({ examples: ['8|9'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(TvResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvLanguageLanguage: t.procedure
    .input(
      v.object({
        language: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          language: SpokenLanguageSchema,
          results: v.array(TvResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvGenreGenreId: t.procedure
    .input(
      v.object({
        genreId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          genre: GenreSchema,
          results: v.array(TvResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvNetworkNetworkId: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          network: NetworkSchema,
          results: v.array(TvResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvUpcoming: t.procedure
    .input(
      v.object({
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(TvResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTrending: t.procedure
    .input(
      v.object({
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(v.union([MovieResultSchema, TvResultSchema, PersonResultSchema])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverKeywordKeywordIdMovies: t.procedure
    .input(
      v.object({
        keywordId: v.pipe(v.number(), v.metadata({ examples: [207317] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(MovieResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverGenresliderMovie: t.procedure
    .input(v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })))
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.metadata({ examples: [1] })),
            backdrops: v.array(v.string()),
            name: v.pipe(v.string(), v.metadata({ examples: ['Genre Name'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverGenresliderTv: t.procedure
    .input(v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })))
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.metadata({ examples: [1] })),
            backdrops: v.array(v.string()),
            name: v.pipe(v.string(), v.metadata({ examples: ['Genre Name'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverWatchlist: t.procedure
    .input(v.object({ page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })) }))
    .output(
      v.partial(
        v.object({
          page: v.number(),
          totalPages: v.number(),
          totalResults: v.number(),
          results: v.array(
            v.partial(
              v.object({
                tmdbId: v.pipe(v.number(), v.metadata({ examples: [1] })),
                ratingKey: v.string(),
                type: v.string(),
                title: v.string(),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
