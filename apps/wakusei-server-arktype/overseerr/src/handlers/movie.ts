import { os } from '@orpc/server'
import { type } from 'arktype'
import { MovieDetailsSchema, MovieResultSchema } from '../components'

export const getMovieMovieId = os
  .route({
    method: 'GET',
    path: '/movie/{movieId}',
    tags: ['movies'],
    summary: 'Get movie details',
    description: 'Returns full movie details in a JSON object.',
    successDescription: 'Movie details',
  })
  .input(
    type({
      movieId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
    }),
  )
  .output(MovieDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMovieMovieIdRecommendations = os
  .route({
    method: 'GET',
    path: '/movie/{movieId}/recommendations',
    tags: ['movies'],
    summary: 'Get recommended movies',
    description: 'Returns list of recommended movies based on provided movie ID in a JSON object.',
    successDescription: 'List of movies',
  })
  .input(
    type({
      movieId: type('string').pipe((data, ctx) => {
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

export const getMovieMovieIdSimilar = os
  .route({
    method: 'GET',
    path: '/movie/{movieId}/similar',
    tags: ['movies'],
    summary: 'Get similar movies',
    description: 'Returns list of similar movies based on the provided movieId in a JSON object.',
    successDescription: 'List of movies',
  })
  .input(
    type({
      movieId: type('string').pipe((data, ctx) => {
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

export const getMovieMovieIdRatings = os
  .route({
    method: 'GET',
    path: '/movie/{movieId}/ratings',
    tags: ['movies'],
    summary: 'Get movie ratings',
    description: 'Returns ratings based on the provided movieId in a JSON object.',
    successDescription: 'Ratings returned',
  })
  .input(
    type({
      movieId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'title?': 'string',
      'year?': 'number',
      'url?': 'string',
      'criticsScore?': 'number',
      'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
      'audienceScore?': 'number',
      'audienceRating?': "'Spilled' | 'Upright'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMovieMovieIdRatingscombined = os
  .route({
    method: 'GET',
    path: '/movie/{movieId}/ratingscombined',
    tags: ['movies'],
    summary: 'Get RT and IMDB movie ratings combined',
    description:
      'Returns ratings from RottenTomatoes and IMDB based on the provided movieId in a JSON object.',
    successDescription: 'Ratings returned',
  })
  .input(
    type({
      movieId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'rt?': type({
        'title?': 'string',
        'year?': 'number',
        'url?': 'string',
        'criticsScore?': 'number',
        'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
        'audienceScore?': 'number',
        'audienceRating?': "'Spilled' | 'Upright'",
      }),
      'imdb?': type({ 'title?': 'string', 'url?': 'string', 'criticsScore?': 'number' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
