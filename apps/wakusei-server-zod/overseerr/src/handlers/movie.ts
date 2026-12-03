import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      movieId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [337401] }),
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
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
    z.object({
      movieId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [337401] }),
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
    z.object({
      movieId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [337401] }),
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
    z.object({
      movieId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [337401] }),
    }),
  )
  .output(
    z.object({
      title: z
        .string()
        .meta({ examples: ['Mulan'] })
        .exactOptional(),
      year: z
        .number()
        .meta({ examples: [2020] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
        .exactOptional(),
      criticsScore: z
        .number()
        .meta({ examples: [85] })
        .exactOptional(),
      criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
      audienceScore: z
        .number()
        .meta({ examples: [65] })
        .exactOptional(),
      audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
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
    z.object({
      movieId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [337401] }),
    }),
  )
  .output(
    z.object({
      rt: z
        .object({
          title: z
            .string()
            .meta({ examples: ['Mulan'] })
            .exactOptional(),
          year: z
            .number()
            .meta({ examples: [2020] })
            .exactOptional(),
          url: z
            .string()
            .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
            .exactOptional(),
          criticsScore: z
            .number()
            .meta({ examples: [85] })
            .exactOptional(),
          criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
          audienceScore: z
            .number()
            .meta({ examples: [65] })
            .exactOptional(),
          audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
        })
        .exactOptional(),
      imdb: z
        .object({
          title: z
            .string()
            .meta({ examples: ['I am Legend'] })
            .exactOptional(),
          url: z
            .string()
            .meta({ examples: ['https://www.imdb.com/title/tt0480249'] })
            .exactOptional(),
          criticsScore: z
            .number()
            .meta({ examples: [6.5] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
