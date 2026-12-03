import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter?': FilterOverShortTournamentsSchema,
      'search?': SearchOverShortTournamentsSchema,
      'sort?': SortOverShortTournamentsSchema,
      'range?': RangeOverShortTournamentsSchema,
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
    type({
      'filter?': FilterOverShortTournamentsSchema,
      'search?': SearchOverShortTournamentsSchema,
      'sort?': SortOverShortTournamentsSchema,
      'range?': RangeOverShortTournamentsSchema,
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
    type({
      'filter?': FilterOverShortTournamentsSchema,
      'search?': SearchOverShortTournamentsSchema,
      'sort?': SortOverShortTournamentsSchema,
      'range?': RangeOverShortTournamentsSchema,
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
    type({
      'filter?': FilterOverShortTournamentsSchema,
      'search?': SearchOverShortTournamentsSchema,
      'sort?': SortOverShortTournamentsSchema,
      'range?': RangeOverShortTournamentsSchema,
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  .input(type({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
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
    type({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
      'filter?': FilterOverBracketsSchema,
      'range?': RangeOverBracketsSchema,
      'sort?': SortOverBracketsSchema,
      'search?': SearchOverBracketsSchema,
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
    type({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
      'filter?': FilterOverMatchesSchema,
      'search?': SearchOverMatchesSchema,
      'sort?': SortOverMatchesSchema,
      'range?': RangeOverMatchesSchema,
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
    type({
      tournament_id_or_slug: type('string'),
      'filter?': FilterOverPlayersSchema,
      'search?': SearchOverPlayersSchema,
      'sort?': SortOverPlayersSchema,
      'range?': RangeOverPlayersSchema,
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  .input(type({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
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
    type({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
    type({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
      'filter?': FilterOverTeamsSchema,
      'search?': SearchOverTeamsSchema,
      'sort?': SortOverTeamsSchema,
      'range?': RangeOverTeamsSchema,
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(TeamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
