import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FilterOverLeaguesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  FilterOverShortVideogameVersionsSchema,
  LeaguesSchema,
  RangeOverLeaguesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  RangeOverShortVideogameVersionsSchema,
  SearchOverLeaguesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverShortVideogameVersionsSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  ShortVideogameVersionsSchema,
  SortOverLeaguesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
  SortOverShortVideogameVersionsSchema,
  VideogameIDOrSlugSchema,
  VideogameSchema,
  VideogamesSchema,
} from '../components'

export const getVideogames = os
  .route({
    method: 'GET',
    path: '/videogames',
    tags: ['Videogames'],
    summary: 'List videogames',
    description: 'List videogames',
    successDescription: 'A list of videogames',
  })
  .input(
    type({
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
  .output(VideogamesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideogamesVideogameIdOrSlug = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}',
    tags: ['Videogames'],
    summary: 'Get a videogame',
    description: 'Get a single videogame by ID or by slug',
    successDescription: 'A videogame',
  })
  .input(type({ videogame_id_or_slug: VideogameIDOrSlugSchema }))
  .output(VideogameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideogamesVideogameIdOrSlugLeagues = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}/leagues',
    tags: ['Videogames'],
    successDescription: 'A list of leagues',
  })
  .input(
    type({
      videogame_id_or_slug: VideogameIDOrSlugSchema,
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

export const getVideogamesVideogameIdOrSlugSeries = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}/series',
    tags: ['Videogames'],
    summary: 'List series for a videogame',
    description: 'List series for the given videogame',
    successDescription: 'A list of series',
  })
  .input(
    type({
      videogame_id_or_slug: VideogameIDOrSlugSchema,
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

export const getVideogamesVideogameIdOrSlugTournaments = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}/tournaments',
    tags: ['Videogames'],
    summary: 'Get tournaments for a videogame',
    description: 'List tournaments of the given videogame',
    successDescription: 'A list of tournaments',
  })
  .input(
    type({
      videogame_id_or_slug: VideogameIDOrSlugSchema,
      'filter?': FilterOverShortTournamentsSchema,
      'range?': RangeOverShortTournamentsSchema,
      'sort?': SortOverShortTournamentsSchema,
      'search?': SearchOverShortTournamentsSchema,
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

export const getVideogamesVideogameIdOrSlugVersions = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}/versions',
    tags: ['Videogames'],
    summary: 'List videogame versions',
    description: 'List available versions for a given videogame',
    successDescription: "A list of a videogame's versions",
  })
  .input(
    type({
      videogame_id_or_slug: VideogameIDOrSlugSchema,
      'filter?': FilterOverShortVideogameVersionsSchema,
      'range?': RangeOverShortVideogameVersionsSchema,
      'sort?': SortOverShortVideogameVersionsSchema,
      'search?': SearchOverShortVideogameVersionsSchema,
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
  .output(ShortVideogameVersionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
