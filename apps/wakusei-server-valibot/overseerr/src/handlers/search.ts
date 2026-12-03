import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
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
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['christmas'] })),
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
        results: v.array(KeywordSchema),
      }),
    ),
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
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['Disney'] })),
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
        results: v.array(CompanySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
