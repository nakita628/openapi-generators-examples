import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        genre: z
          .string()
          .meta({ examples: [18] })
          .exactOptional(),
        studio: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        keywords: z
          .string()
          .meta({ examples: ['1,2'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['popularity.desc'] })
          .exactOptional(),
        primaryReleaseDateGte: z
          .string()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        primaryReleaseDateLte: z
          .string()
          .meta({ examples: ['2023-01-01'] })
          .exactOptional(),
        withRuntimeGte: z
          .number()
          .meta({ examples: [60] })
          .exactOptional(),
        withRuntimeLte: z
          .number()
          .meta({ examples: [120] })
          .exactOptional(),
        voteAverageGte: z
          .number()
          .meta({ examples: [7] })
          .exactOptional(),
        voteAverageLte: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        voteCountGte: z
          .number()
          .meta({ examples: [7] })
          .exactOptional(),
        voteCountLte: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        watchRegion: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        watchProviders: z
          .string()
          .meta({ examples: ['8|9'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesGenreGenreId: t.procedure
    .input(
      z.object({
        genreId: z.string().meta({ examples: ['1'] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        genre: GenreSchema.exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesLanguageLanguage: t.procedure
    .input(
      z.object({
        language: z.string().meta({ examples: ['en'] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        language: SpokenLanguageSchema.exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesStudioStudioId: t.procedure
    .input(
      z.object({
        studioId: z.string().meta({ examples: ['1'] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        studio: ProductionCompanySchema.exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesUpcoming: t.procedure
    .input(
      z.object({
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTv: t.procedure
    .input(
      z.object({
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        genre: z
          .string()
          .meta({ examples: [18] })
          .exactOptional(),
        network: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        keywords: z
          .string()
          .meta({ examples: ['1,2'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['popularity.desc'] })
          .exactOptional(),
        firstAirDateGte: z
          .string()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        firstAirDateLte: z
          .string()
          .meta({ examples: ['2023-01-01'] })
          .exactOptional(),
        withRuntimeGte: z
          .number()
          .meta({ examples: [60] })
          .exactOptional(),
        withRuntimeLte: z
          .number()
          .meta({ examples: [120] })
          .exactOptional(),
        voteAverageGte: z
          .number()
          .meta({ examples: [7] })
          .exactOptional(),
        voteAverageLte: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        voteCountGte: z
          .number()
          .meta({ examples: [7] })
          .exactOptional(),
        voteCountLte: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        watchRegion: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        watchProviders: z
          .string()
          .meta({ examples: ['8|9'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvLanguageLanguage: t.procedure
    .input(
      z.object({
        language: z.string().meta({ examples: ['en'] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        language: SpokenLanguageSchema.exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvGenreGenreId: t.procedure
    .input(
      z.object({
        genreId: z.string().meta({ examples: ['1'] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        genre: GenreSchema.exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvNetworkNetworkId: t.procedure
    .input(
      z.object({
        networkId: z.string().meta({ examples: ['1'] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        network: NetworkSchema.exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvUpcoming: t.procedure
    .input(
      z.object({
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(TvResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTrending: t.procedure
    .input(
      z.object({
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z
          .array(z.union([MovieResultSchema, TvResultSchema, PersonResultSchema]))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverKeywordKeywordIdMovies: t.procedure
    .input(
      z.object({
        keywordId: z.number().meta({ examples: [207317] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverGenresliderMovie: t.procedure
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .number()
            .meta({ examples: [1] })
            .exactOptional(),
          backdrops: z.array(z.string()).exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Genre Name'] })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverGenresliderTv: t.procedure
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .number()
            .meta({ examples: [1] })
            .exactOptional(),
          backdrops: z.array(z.string()).exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Genre Name'] })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverWatchlist: t.procedure
    .input(
      z.object({
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        totalPages: z.number().exactOptional(),
        totalResults: z.number().exactOptional(),
        results: z
          .array(
            z.object({
              tmdbId: z
                .number()
                .meta({ examples: [1] })
                .exactOptional(),
              ratingKey: z.string().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
