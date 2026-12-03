import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'search?': SearchOverLeaguesSchema,
      'sort?': SortOverLeaguesSchema,
      'range?': RangeOverLeaguesSchema,
      'filter?': FilterOverLeaguesSchema,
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
  .input(type({ league_id_or_slug: LeagueIDOrSlugSchema }))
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
    type({
      league_id_or_slug: LeagueIDOrSlugSchema,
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
    type({
      league_id_or_slug: LeagueIDOrSlugSchema,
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
    type({
      league_id_or_slug: LeagueIDOrSlugSchema,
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
    type({
      league_id_or_slug: LeagueIDOrSlugSchema,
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
    type({
      league_id_or_slug: LeagueIDOrSlugSchema,
      'filter?': FilterOverSeriesSchema,
      'search?': SearchOverSeriesSchema,
      'sort?': SortOverSeriesSchema,
      'range?': RangeOverSeriesSchema,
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
    type({
      league_id_or_slug: LeagueIDOrSlugSchema,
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
