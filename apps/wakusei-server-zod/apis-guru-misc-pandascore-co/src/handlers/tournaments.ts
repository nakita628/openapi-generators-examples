import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BracketsSchema,
  FilterOverBracketsSchema,
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  FilterOverShortTournamentsSchema,
  FilterOverTeamsSchema,
  MatchesSchema,
  PlayersSchema,
  RangeOverBracketsSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  RangeOverShortTournamentsSchema,
  RangeOverTeamsSchema,
  SearchOverBracketsSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SearchOverShortTournamentsSchema,
  SearchOverTeamsSchema,
  ShortTournamentsSchema,
  SortOverBracketsSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
  SortOverShortTournamentsSchema,
  SortOverTeamsSchema,
  StandingsSchema,
  TeamsSchema,
  TournamentIDOrSlugSchema,
  TournamentRostersSchema,
  TournamentSchema,
} from '../components'

export const getTournaments = os
  .route({
    method: 'GET',
    path: '/tournaments',
    tags: ['Tournaments'],
    summary: 'List tournaments',
    description: 'List tournaments',
    successDescription: 'A list of tournaments',
  })
  .input(
    z.object({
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

export const getTournamentsPast = os
  .route({
    method: 'GET',
    path: '/tournaments/past',
    tags: ['Tournaments'],
    summary: 'Get past tournaments',
    description: 'List past tournaments',
    successDescription: 'A list of tournaments',
  })
  .input(
    z.object({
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

export const getTournamentsRunning = os
  .route({
    method: 'GET',
    path: '/tournaments/running',
    tags: ['Tournaments'],
    summary: 'Get running tournaments',
    description: 'List currently running tournaments',
    successDescription: 'A list of tournaments',
  })
  .input(
    z.object({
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

export const getTournamentsUpcoming = os
  .route({
    method: 'GET',
    path: '/tournaments/upcoming',
    tags: ['Tournaments'],
    summary: 'Get upcoming tournaments',
    description: 'List upcoming tournaments',
    successDescription: 'A list of tournaments',
  })
  .input(
    z.object({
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

export const getTournamentsTournamentIdOrSlug = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}',
    tags: ['Tournaments'],
    summary: 'Get a tournament',
    description: 'Get a single tournament by ID or by slug',
    successDescription: 'A detailed tournament',
  })
  .input(z.object({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
  .output(TournamentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlugBrackets = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/brackets',
    tags: ['Tournaments'],
    summary: "Get a tournament's brackets",
    description: 'Get the brackets of the given tournament',
    successDescription: 'A tree of games played during a tournament',
  })
  .input(
    z.object({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
      filter: FilterOverBracketsSchema.exactOptional(),
      range: RangeOverBracketsSchema.exactOptional(),
      sort: SortOverBracketsSchema.exactOptional(),
      search: SearchOverBracketsSchema.exactOptional(),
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
  .output(BracketsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlugMatches = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/matches',
    tags: ['Tournaments'],
    summary: 'Get matches for tournament',
    description: 'List matches for the given tournament',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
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

export const getTournamentsTournamentIdOrSlugPlayers = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/players',
    tags: ['Tournaments'],
    summary: 'Get players for a tournament',
    description: 'List players for the given tournament',
    successDescription: 'A list of players',
  })
  .input(
    z.object({
      tournament_id_or_slug: z.string(),
      filter: FilterOverPlayersSchema.exactOptional(),
      search: SearchOverPlayersSchema.exactOptional(),
      sort: SortOverPlayersSchema.exactOptional(),
      range: RangeOverPlayersSchema.exactOptional(),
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
  .output(PlayersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlugRosters = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/rosters',
    tags: ['Tournaments'],
    summary: 'Get rosters for a tournament',
    description: 'List participants (player or team) for a given tournament.',
    successDescription: 'Tournament rosters (team or player)',
  })
  .input(z.object({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
  .output(TournamentRostersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlugStandings = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/standings',
    tags: ['Tournaments'],
    summary: 'Get tournament standings',
    description: 'Get the current standings for a given tournament',
    successDescription: 'Ranking of teams in a tournament',
  })
  .input(
    z.object({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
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
  .output(StandingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlugTeams = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/teams',
    tags: ['tournaments'],
    summary: 'Get teams for a tournament',
    description: 'List teams for the given tournament',
    successDescription: 'A list of teams',
  })
  .input(
    z.object({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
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
