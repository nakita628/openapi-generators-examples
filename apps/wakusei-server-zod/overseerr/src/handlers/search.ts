import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string().meta({ examples: ['Mulan'] }),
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
    z.object({
      query: z.string().meta({ examples: ['christmas'] }),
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
      results: z.array(KeywordSchema).exactOptional(),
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
    z.object({
      query: z.string().meta({ examples: ['Disney'] }),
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
      results: z.array(CompanySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
