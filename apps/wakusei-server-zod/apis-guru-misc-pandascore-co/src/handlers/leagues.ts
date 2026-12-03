import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FilterOverLeaguesSchema,
  FilterOverMatchesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  LeagueIDOrSlugSchema,
  LeagueSchema,
  LeaguesSchema,
  MatchesSchema,
  RangeOverLeaguesSchema,
  RangeOverMatchesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  SortOverLeaguesSchema,
  SortOverMatchesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
} from '../components'

export const getLeagues = os
  .route({
    method: 'GET',
    path: '/leagues',
    tags: ['Leagues'],
    summary: 'List leagues',
    description: 'List leagues',
    successDescription: 'A list of leagues',
  })
  .input(
    z.object({
      search: SearchOverLeaguesSchema.exactOptional(),
      sort: SortOverLeaguesSchema.exactOptional(),
      range: RangeOverLeaguesSchema.exactOptional(),
      filter: FilterOverLeaguesSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(LeaguesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaguesLeagueIdOrSlug = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id_or_slug}',
    tags: ['Leagues'],
    summary: 'Get a league',
    description: 'Get a single league by ID or by slug',
    successDescription: 'A league',
  })
  .input(z.object({ league_id_or_slug: LeagueIDOrSlugSchema }))
  .output(LeagueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaguesLeagueIdOrSlugMatches = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id_or_slug}/matches',
    tags: ['Leagues'],
    summary: 'Get matches for a league',
    description: 'List matches of the given league',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      league_id_or_slug: LeagueIDOrSlugSchema,
      filter: FilterOverMatchesSchema.exactOptional(),
      search: SearchOverMatchesSchema.exactOptional(),
      sort: SortOverMatchesSchema.exactOptional(),
      range: RangeOverMatchesSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(MatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaguesLeagueIdOrSlugMatchesPast = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id_or_slug}/matches/past',
    tags: ['Leagues'],
    summary: 'Get past matches for league',
    description: 'List past matches for the given league',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      league_id_or_slug: LeagueIDOrSlugSchema,
      filter: FilterOverMatchesSchema.exactOptional(),
      search: SearchOverMatchesSchema.exactOptional(),
      sort: SortOverMatchesSchema.exactOptional(),
      range: RangeOverMatchesSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(MatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaguesLeagueIdOrSlugMatchesRunning = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id_or_slug}/matches/running',
    tags: ['Leagues'],
    summary: 'Get running matches for league',
    description: 'List currently running matches for the given league',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      league_id_or_slug: LeagueIDOrSlugSchema,
      filter: FilterOverMatchesSchema.exactOptional(),
      search: SearchOverMatchesSchema.exactOptional(),
      sort: SortOverMatchesSchema.exactOptional(),
      range: RangeOverMatchesSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(MatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaguesLeagueIdOrSlugMatchesUpcoming = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id_or_slug}/matches/upcoming',
    tags: ['Leagues'],
    summary: 'Get upcoming matches for league',
    description: 'List upcoming matches for the given league',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      league_id_or_slug: LeagueIDOrSlugSchema,
      filter: FilterOverMatchesSchema.exactOptional(),
      search: SearchOverMatchesSchema.exactOptional(),
      sort: SortOverMatchesSchema.exactOptional(),
      range: RangeOverMatchesSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(MatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaguesLeagueIdOrSlugSeries = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id_or_slug}/series',
    tags: ['Leagues'],
    summary: 'List series of a league',
    description: 'List series for the given league',
    successDescription: 'A list of series',
  })
  .input(
    z.object({
      league_id_or_slug: LeagueIDOrSlugSchema,
      filter: FilterOverSeriesSchema.exactOptional(),
      search: SearchOverSeriesSchema.exactOptional(),
      sort: SortOverSeriesSchema.exactOptional(),
      range: RangeOverSeriesSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(SeriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaguesLeagueIdOrSlugTournaments = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id_or_slug}/tournaments',
    tags: ['Leagues'],
    summary: 'Get tournaments for a league',
    description: 'List tournaments of the given league',
    successDescription: 'A list of tournaments',
  })
  .input(
    z.object({
      league_id_or_slug: LeagueIDOrSlugSchema,
      filter: FilterOverShortTournamentsSchema.exactOptional(),
      search: SearchOverShortTournamentsSchema.exactOptional(),
      sort: SortOverShortTournamentsSchema.exactOptional(),
      range: RangeOverShortTournamentsSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(ShortTournamentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
