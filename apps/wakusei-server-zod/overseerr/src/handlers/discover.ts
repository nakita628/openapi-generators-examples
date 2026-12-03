import { os } from '@orpc/server'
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

export const getDiscoverMovies = os
  .route({
    method: 'GET',
    path: '/discover/movies',
    tags: ['search'],
    summary: 'Discover movies',
    description: 'Returns a list of movies in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [60] })
        .exactOptional(),
      withRuntimeLte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [120] })
        .exactOptional(),
      voteAverageGte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [7] })
        .exactOptional(),
      voteAverageLte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      voteCountGte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [7] })
        .exactOptional(),
      voteCountLte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverMoviesGenreGenreId = os
  .route({
    method: 'GET',
    path: '/discover/movies/genre/{genreId}',
    tags: ['search'],
    summary: 'Discover movies by genre',
    description: 'Returns a list of movies based on the provided genre ID in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      genreId: z.string().meta({ examples: ['1'] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverMoviesLanguageLanguage = os
  .route({
    method: 'GET',
    path: '/discover/movies/language/{language}',
    tags: ['search'],
    summary: 'Discover movies by original language',
    description:
      'Returns a list of movies based on the provided ISO 639-1 language code in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      language: z.string().meta({ examples: ['en'] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverMoviesStudioStudioId = os
  .route({
    method: 'GET',
    path: '/discover/movies/studio/{studioId}',
    tags: ['search'],
    summary: 'Discover movies by studio',
    description: 'Returns a list of movies based on the provided studio ID in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      studioId: z.string().meta({ examples: ['1'] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverMoviesUpcoming = os
  .route({
    method: 'GET',
    path: '/discover/movies/upcoming',
    tags: ['search'],
    summary: 'Upcoming movies',
    description: 'Returns a list of movies in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverTv = os
  .route({
    method: 'GET',
    path: '/discover/tv',
    tags: ['search'],
    summary: 'Discover TV shows',
    description: 'Returns a list of TV shows in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [60] })
        .exactOptional(),
      withRuntimeLte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [120] })
        .exactOptional(),
      voteAverageGte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [7] })
        .exactOptional(),
      voteAverageLte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      voteCountGte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [7] })
        .exactOptional(),
      voteCountLte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverTvLanguageLanguage = os
  .route({
    method: 'GET',
    path: '/discover/tv/language/{language}',
    tags: ['search'],
    summary: 'Discover TV shows by original language',
    description:
      'Returns a list of TV shows based on the provided ISO 639-1 language code in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      language: z.string().meta({ examples: ['en'] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverTvGenreGenreId = os
  .route({
    method: 'GET',
    path: '/discover/tv/genre/{genreId}',
    tags: ['search'],
    summary: 'Discover TV shows by genre',
    description: 'Returns a list of TV shows based on the provided genre ID in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      genreId: z.string().meta({ examples: ['1'] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverTvNetworkNetworkId = os
  .route({
    method: 'GET',
    path: '/discover/tv/network/{networkId}',
    tags: ['search'],
    summary: 'Discover TV shows by network',
    description: 'Returns a list of TV shows based on the provided network ID in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      networkId: z.string().meta({ examples: ['1'] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverTvUpcoming = os
  .route({
    method: 'GET',
    path: '/discover/tv/upcoming',
    tags: ['search'],
    summary: 'Discover Upcoming TV shows',
    description: 'Returns a list of upcoming TV shows in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverTrending = os
  .route({
    method: 'GET',
    path: '/discover/trending',
    tags: ['search'],
    summary: 'Trending movies and TV',
    description: 'Returns a list of movies and TV shows in a JSON object.',
    successDescription: 'Results',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverKeywordKeywordIdMovies = os
  .route({
    method: 'GET',
    path: '/discover/keyword/{keywordId}/movies',
    tags: ['search'],
    summary: 'Get movies from keyword',
    description: 'Returns list of movies based on the provided keyword ID a JSON object.',
    successDescription: 'List of movies',
  })
  .input(
    z.object({
      keywordId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [207317] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverGenresliderMovie = os
  .route({
    method: 'GET',
    path: '/discover/genreslider/movie',
    tags: ['search'],
    summary: 'Get genre slider data for movies',
    description: 'Returns a list of genres with backdrops attached',
    successDescription: 'Genre slider data returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverGenresliderTv = os
  .route({
    method: 'GET',
    path: '/discover/genreslider/tv',
    tags: ['search'],
    summary: 'Get genre slider data for TV series',
    description: 'Returns a list of genres with backdrops attached',
    successDescription: 'Genre slider data returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoverWatchlist = os
  .route({
    method: 'GET',
    path: '/discover/watchlist',
    tags: ['search'],
    summary: 'Get the Plex watchlist.',
    successDescription: 'Watchlist data returned',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
