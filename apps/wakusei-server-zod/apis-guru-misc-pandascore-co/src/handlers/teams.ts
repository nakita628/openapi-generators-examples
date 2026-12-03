import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FilterOverLeaguesSchema,
  FilterOverMatchesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  FilterOverTeamsSchema,
  LeaguesSchema,
  MatchesSchema,
  RangeOverLeaguesSchema,
  RangeOverMatchesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  RangeOverTeamsSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverTeamsSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  SortOverLeaguesSchema,
  SortOverMatchesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
  SortOverTeamsSchema,
  TeamIDOrSlugSchema,
  TeamSchema,
  TeamsSchema,
} from '../components'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['Teams'],
    summary: 'List teams',
    description: 'List teams',
    successDescription: 'A list of teams',
  })
  .input(
    z.object({
      filter: FilterOverTeamsSchema.exactOptional(),
      search: SearchOverTeamsSchema.exactOptional(),
      sort: SortOverTeamsSchema.exactOptional(),
      range: RangeOverTeamsSchema.exactOptional(),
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
  .output(TeamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdOrSlug = os
  .route({
    method: 'GET',
    path: '/teams/{team_id_or_slug}',
    tags: ['Teams'],
    summary: 'Get a team',
    description: 'Get a single team by ID or by slug',
    successDescription: 'A team',
  })
  .input(z.object({ team_id_or_slug: TeamIDOrSlugSchema }))
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdOrSlugLeagues = os
  .route({
    method: 'GET',
    path: '/teams/{team_id_or_slug}/leagues',
    tags: ['Teams'],
    summary: 'Get leagues for a team',
    description: 'List leagues in which the given team was part of',
    successDescription: 'A list of leagues',
  })
  .input(
    z.object({
      team_id_or_slug: TeamIDOrSlugSchema,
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

export const getTeamsTeamIdOrSlugMatches = os
  .route({
    method: 'GET',
    path: '/teams/{team_id_or_slug}/matches',
    tags: ['Teams'],
    summary: 'Get matches for team',
    description: 'List matches for the given team',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      team_id_or_slug: TeamIDOrSlugSchema,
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

export const getTeamsTeamIdOrSlugSeries = os
  .route({
    method: 'GET',
    path: '/teams/{team_id_or_slug}/series',
    tags: ['Teams'],
    summary: 'Get series for a team',
    description: 'List series in which the given team was part of',
    successDescription: 'A list of series',
  })
  .input(
    z.object({
      team_id_or_slug: TeamIDOrSlugSchema,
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

export const getTeamsTeamIdOrSlugTournaments = os
  .route({
    method: 'GET',
    path: '/teams/{team_id_or_slug}/tournaments',
    tags: ['Teams'],
    summary: 'Get tournaments for a team',
    description: 'List tournaments in which the given team was part of',
    successDescription: 'A list of tournaments',
  })
  .input(
    z.object({
      team_id_or_slug: TeamIDOrSlugSchema,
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
