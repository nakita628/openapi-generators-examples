import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      tvId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [76479] }),
      ),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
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
    v.object({
      tvId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [76479] }),
      ),
      seasonId: v.pipe(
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
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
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
    v.object({
      tvId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [76479] }),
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
        results: v.array(TvResultSchema),
      }),
    ),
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
    v.object({
      tvId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [76479] }),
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
        results: v.array(TvResultSchema),
      }),
    ),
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
    v.object({
      tvId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [76479] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        title: v.pipe(v.string(), v.metadata({ examples: ['The Boys'] })),
        year: v.pipe(v.number(), v.metadata({ examples: [2019] })),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
        ),
        criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
        criticsRating: v.picklist(['Rotten', 'Fresh']),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
