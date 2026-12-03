import { os } from '@orpc/server'
import * as z from 'zod'
import { AnimeSearchSchema, SeasonsSchema } from '../components'

export const getSeasonsNow = os
  .route({
    method: 'GET',
    path: '/seasons/now',
    tags: ['seasons'],
    successDescription: 'Returns current seasonal anime',
  })
  .input(
    z.object({
      filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
      sfw: z.stringbool().exactOptional(),
      unapproved: z.stringbool().exactOptional(),
      continuing: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AnimeSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeasonsYearSeason = os
  .route({
    method: 'GET',
    path: '/seasons/{year}/{season}',
    tags: ['seasons'],
    successDescription: 'Returns seasonal anime',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      season: z.string(),
      filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
      sfw: z.stringbool().exactOptional(),
      unapproved: z.stringbool().exactOptional(),
      continuing: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AnimeSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeasons = os
  .route({
    method: 'GET',
    path: '/seasons',
    tags: ['seasons'],
    successDescription: 'Returns available list of seasons',
  })
  .output(SeasonsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeasonsUpcoming = os
  .route({
    method: 'GET',
    path: '/seasons/upcoming',
    tags: ['seasons'],
    successDescription: "Returns upcoming season's anime",
  })
  .input(
    z.object({
      filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
      sfw: z.stringbool().exactOptional(),
      unapproved: z.stringbool().exactOptional(),
      continuing: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AnimeSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
