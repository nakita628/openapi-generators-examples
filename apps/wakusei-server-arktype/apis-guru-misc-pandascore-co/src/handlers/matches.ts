import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FilterOverMatchesSchema,
  MatchIDOrSlugSchema,
  MatchOpponentsObjectSchema,
  MatchSchema,
  MatchesSchema,
  RangeOverMatchesSchema,
  SearchOverMatchesSchema,
  SortOverMatchesSchema,
} from '../components'

export const getMatches = os
  .route({
    method: 'GET',
    path: '/matches',
    tags: ['Matches'],
    summary: 'List matches',
    description: 'List matches',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    type({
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

export const getMatchesPast = os
  .route({
    method: 'GET',
    path: '/matches/past',
    tags: ['Matches'],
    summary: 'Get past matches',
    description: 'List past matches',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    type({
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

export const getMatchesRunning = os
  .route({
    method: 'GET',
    path: '/matches/running',
    tags: ['Matches'],
    summary: 'Get running matches',
    description: 'List currently running matches',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    type({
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

export const getMatchesUpcoming = os
  .route({
    method: 'GET',
    path: '/matches/upcoming',
    tags: ['Matches'],
    summary: 'Get upcoming matches',
    description: 'List upcoming matches',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    type({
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

export const getMatchesMatchIdOrSlug = os
  .route({
    method: 'GET',
    path: '/matches/{match_id_or_slug}',
    tags: ['Matches'],
    summary: 'Get a match',
    description: 'Get a single match by ID or by slug',
    successDescription: 'A match of any e-sport',
  })
  .input(type({ match_id_or_slug: MatchIDOrSlugSchema }))
  .output(MatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMatchesMatchIdOrSlugOpponents = os
  .route({
    method: 'GET',
    path: '/matches/{match_id_or_slug}/opponents',
    tags: ['Matches'],
    summary: "Get match's opponents",
    description: 'List opponents (player or teams) for the given match',
    successDescription: "The match's opponents",
  })
  .input(type({ match_id_or_slug: MatchIDOrSlugSchema }))
  .output(MatchOpponentsObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
