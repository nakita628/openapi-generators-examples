import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      tvId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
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
    type({
      tvId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      seasonId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'language?': type('string'),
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
    type({
      tvId: type('string').pipe((data, ctx) => {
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
      'results?': type(TvResultSchema).array(),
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
    type({
      tvId: type('string').pipe((data, ctx) => {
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
      'results?': type(TvResultSchema).array(),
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
    type({
      tvId: type('string').pipe((data, ctx) => {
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
      'criticsRating?': "'Rotten' | 'Fresh'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
