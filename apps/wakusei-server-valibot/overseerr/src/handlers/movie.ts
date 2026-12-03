import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      movieId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [337401] }),
      ),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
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
    v.object({
      movieId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [337401] }),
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
    v.object({
      movieId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [337401] }),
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
    v.object({
      movieId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [337401] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        title: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
        year: v.pipe(v.number(), v.metadata({ examples: [2020] })),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
        ),
        criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
        criticsRating: v.picklist(['Rotten', 'Fresh', 'Certified Fresh']),
        audienceScore: v.pipe(v.number(), v.metadata({ examples: [65] })),
        audienceRating: v.picklist(['Spilled', 'Upright']),
      }),
    ),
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
    v.object({
      movieId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [337401] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        rt: v.partial(
          v.object({
            title: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
            year: v.pipe(v.number(), v.metadata({ examples: [2020] })),
            url: v.pipe(
              v.string(),
              v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
            ),
            criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
            criticsRating: v.picklist(['Rotten', 'Fresh', 'Certified Fresh']),
            audienceScore: v.pipe(v.number(), v.metadata({ examples: [65] })),
            audienceRating: v.picklist(['Spilled', 'Upright']),
          }),
        ),
        imdb: v.partial(
          v.object({
            title: v.pipe(v.string(), v.metadata({ examples: ['I am Legend'] })),
            url: v.pipe(
              v.string(),
              v.metadata({ examples: ['https://www.imdb.com/title/tt0480249'] }),
            ),
            criticsScore: v.pipe(v.number(), v.metadata({ examples: [6.5] })),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
