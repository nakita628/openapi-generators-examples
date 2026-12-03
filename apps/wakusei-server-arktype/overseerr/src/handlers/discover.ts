import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
      'genre?': type('string'),
      'studio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'keywords?': type('string'),
      'sortBy?': type('string'),
      'primaryReleaseDateGte?': type('string'),
      'primaryReleaseDateLte?': type('string'),
      'withRuntimeGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'withRuntimeLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteAverageGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteAverageLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteCountGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteCountLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'watchRegion?': type('string'),
      'watchProviders?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(MovieResultSchema).array(),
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
    type({
      genreId: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'genre?': GenreSchema,
      'results?': type(MovieResultSchema).array(),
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
    type({
      language: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'language?': SpokenLanguageSchema,
      'results?': type(MovieResultSchema).array(),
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
    type({
      studioId: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'studio?': ProductionCompanySchema,
      'results?': type(MovieResultSchema).array(),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(MovieResultSchema).array(),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
      'genre?': type('string'),
      'network?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'keywords?': type('string'),
      'sortBy?': type('string'),
      'firstAirDateGte?': type('string'),
      'firstAirDateLte?': type('string'),
      'withRuntimeGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'withRuntimeLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteAverageGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteAverageLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteCountGte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'voteCountLte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'watchRegion?': type('string'),
      'watchProviders?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(TvResultSchema).array(),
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
    type({
      language: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'language?': SpokenLanguageSchema,
      'results?': type(TvResultSchema).array(),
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
    type({
      genreId: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'genre?': GenreSchema,
      'results?': type(TvResultSchema).array(),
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
    type({
      networkId: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'network?': NetworkSchema,
      'results?': type(TvResultSchema).array(),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(TvResultSchema).array(),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(
        type(type(MovieResultSchema).or(TvResultSchema)).or(PersonResultSchema),
      ).array(),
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
    type({
      keywordId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(MovieResultSchema).array(),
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
  .input(type({ 'language?': type('string') }))
  .output(type(type({ 'id?': 'number', 'backdrops?': 'string[]', 'name?': 'string' })).array())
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
  .input(type({ 'language?': type('string') }))
  .output(type(type({ 'id?': 'number', 'backdrops?': 'string[]', 'name?': 'string' })).array())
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(
        type({
          'tmdbId?': 'number',
          'ratingKey?': 'string',
          'type?': 'string',
          'title?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
