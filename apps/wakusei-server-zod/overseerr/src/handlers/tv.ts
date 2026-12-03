import { os } from '@orpc/server'
import * as z from 'zod'
import { SeasonSchema, TvDetailsSchema, TvResultSchema } from '../components'

export const getTvTvId = os
  .route({
    method: 'GET',
    path: '/tv/{tvId}',
    tags: ['tv'],
    summary: 'Get TV details',
    description: 'Returns full TV details in a JSON object.',
    successDescription: 'TV details',
  })
  .input(
    z.object({
      tvId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [76479] }),
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .output(TvDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTvTvIdSeasonSeasonId = os
  .route({
    method: 'GET',
    path: '/tv/{tvId}/season/{seasonId}',
    tags: ['tv'],
    summary: 'Get season details and episode list',
    description: 'Returns season details with a list of episodes in a JSON object.',
    successDescription: 'TV details',
  })
  .input(
    z.object({
      tvId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [76479] }),
      seasonId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] }),
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTvTvIdRecommendations = os
  .route({
    method: 'GET',
    path: '/tv/{tvId}/recommendations',
    tags: ['tv'],
    summary: 'Get recommended TV series',
    description:
      'Returns list of recommended TV series based on the provided tvId in a JSON object.',
    successDescription: 'List of TV series',
  })
  .input(
    z.object({
      tvId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [76479] }),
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

export const getTvTvIdSimilar = os
  .route({
    method: 'GET',
    path: '/tv/{tvId}/similar',
    tags: ['tv'],
    summary: 'Get similar TV series',
    description: 'Returns list of similar TV series based on the provided tvId in a JSON object.',
    successDescription: 'List of TV series',
  })
  .input(
    z.object({
      tvId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [76479] }),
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

export const getTvTvIdRatings = os
  .route({
    method: 'GET',
    path: '/tv/{tvId}/ratings',
    tags: ['tv'],
    summary: 'Get TV ratings',
    description: 'Returns ratings based on provided tvId in a JSON object.',
    successDescription: 'Ratings returned',
  })
  .input(
    z.object({
      tvId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [76479] }),
    }),
  )
  .output(
    z.object({
      title: z
        .string()
        .meta({ examples: ['The Boys'] })
        .exactOptional(),
      year: z
        .number()
        .meta({ examples: [2019] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
        .exactOptional(),
      criticsScore: z
        .number()
        .meta({ examples: [85] })
        .exactOptional(),
      criticsRating: z.enum(['Rotten', 'Fresh']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
