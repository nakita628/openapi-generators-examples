import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CompanySchema,
  KeywordSchema,
  MovieResultSchema,
  PersonResultSchema,
  TvResultSchema,
} from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['search'],
    summary: 'Search for movies, TV shows, or people',
    description: 'Returns a list of movies, TV shows, or people a JSON object.',
    successDescription: 'Results',
  })
  .input(
    type({
      query: type('string'),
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

export const getSearchKeyword = os
  .route({
    method: 'GET',
    path: '/search/keyword',
    tags: ['search'],
    summary: 'Search for keywords',
    description: 'Returns a list of TMDB keywords matching the search query',
    successDescription: 'Results',
  })
  .input(
    type({
      query: type('string'),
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
      'results?': type(KeywordSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchCompany = os
  .route({
    method: 'GET',
    path: '/search/company',
    tags: ['search'],
    summary: 'Search for companies',
    description:
      'Returns a list of TMDB companies matching the search query. (Will not return origin country)',
    successDescription: 'Results',
  })
  .input(
    type({
      query: type('string'),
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
      'results?': type(CompanySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
