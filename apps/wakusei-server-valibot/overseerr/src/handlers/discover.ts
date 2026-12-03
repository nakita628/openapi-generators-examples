import { os } from '@orpc/server'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      genre: v.optional(v.pipe(v.string(), v.metadata({ examples: [18] }))),
      studio: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1,2'] }))),
      sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['popularity.desc'] }))),
      primaryReleaseDateGte: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2022-01-01'] })),
      ),
      primaryReleaseDateLte: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2023-01-01'] })),
      ),
      withRuntimeGte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      withRuntimeLte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [120] }),
        ),
      ),
      voteAverageGte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [7] }),
        ),
      ),
      voteAverageLte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      voteCountGte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [7] }),
        ),
      ),
      voteCountLte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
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
    v.object({
      genreId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      language: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      studioId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      genre: v.optional(v.pipe(v.string(), v.metadata({ examples: [18] }))),
      network: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1,2'] }))),
      sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['popularity.desc'] }))),
      firstAirDateGte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2022-01-01'] }))),
      firstAirDateLte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-01'] }))),
      withRuntimeGte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      withRuntimeLte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [120] }),
        ),
      ),
      voteAverageGte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [7] }),
        ),
      ),
      voteAverageLte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      voteCountGte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [7] }),
        ),
      ),
      voteCountLte: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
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
    v.object({
      language: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      genreId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      networkId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      keywordId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [207317] }),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
  .input(v.object({ language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))) }))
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
  .input(v.object({ language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))) }))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
