import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
          genre: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [18] })),
          studio: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1,2'] })),
          sortBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['popularity.desc'] }),
          ),
          primaryReleaseDateGte: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2022-01-01'] }),
          ),
          primaryReleaseDateLte: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-01'] }),
          ),
          withRuntimeGte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [60] })),
          withRuntimeLte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [120] })),
          voteAverageGte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
          voteAverageLte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          voteCountGte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
          voteCountLte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          watchRegion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          watchProviders: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['8|9'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesGenreGenreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genreId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          genre: Schema.optionalKey(GenreSchema),
          results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesLanguageLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          language: Schema.optionalKey(SpokenLanguageSchema),
          results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesStudioStudioId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          studioId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          studio: Schema.optionalKey(ProductionCompanySchema),
          results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesUpcoming: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
          genre: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [18] })),
          network: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1,2'] })),
          sortBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['popularity.desc'] }),
          ),
          firstAirDateGte: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2022-01-01'] }),
          ),
          firstAirDateLte: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-01'] }),
          ),
          withRuntimeGte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [60] })),
          withRuntimeLte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [120] })),
          voteAverageGte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
          voteAverageLte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          voteCountGte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
          voteCountLte: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          watchRegion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          watchProviders: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['8|9'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(Schema.Array(TvResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvLanguageLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          language: Schema.optionalKey(SpokenLanguageSchema),
          results: Schema.optionalKey(Schema.Array(TvResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvGenreGenreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genreId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          genre: Schema.optionalKey(GenreSchema),
          results: Schema.optionalKey(Schema.Array(TvResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvNetworkNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          network: Schema.optionalKey(NetworkSchema),
          results: Schema.optionalKey(Schema.Array(TvResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvUpcoming: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(Schema.Array(TvResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTrending: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(
            Schema.Array(Schema.Union([MovieResultSchema, TvResultSchema, PersonResultSchema])),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverKeywordKeywordIdMovies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keywordId: Schema.Number.annotate({ jsonSchemaExamples: [207317] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverGenresliderMovie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
            backdrops: Schema.optionalKey(Schema.Array(Schema.String)),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Genre Name'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverGenresliderTv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
            backdrops: Schema.optionalKey(Schema.Array(Schema.String)),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Genre Name'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverWatchlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number),
          totalPages: Schema.optionalKey(Schema.Number),
          totalResults: Schema.optionalKey(Schema.Number),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tmdbId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                ratingKey: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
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
