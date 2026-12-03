import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GameMediaSchema,
  GameSchema,
  GameWeatherSchema,
  PlayerGameSchema,
  TeamGameSchema,
} from '../components'

export const getGames = os
  .route({
    method: 'GET',
    path: '/games',
    tags: ['games'],
    summary: 'Games and results',
    description: 'Get game results',
    successDescription: 'successful operation',
  })
  .input(
    type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1869'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'seasonType?': type('string'),
      'team?': type('string'),
      'home?': type('string'),
      'away?': type('string'),
      'conference?': type('string'),
      'division?': type('string'),
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(GameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesMedia = os
  .route({
    method: 'GET',
    path: '/games/media',
    tags: ['games'],
    summary: 'Game media information and schedules',
    description: 'Game media information (TV, radio, etc)',
    successDescription: 'successful operation',
  })
  .input(
    type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2001'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'seasonType?': type('string'),
      'team?': type('string'),
      'conference?': type('string'),
      'mediaType?': type('string'),
      'classification?': type('string'),
    }),
  )
  .output(type(GameMediaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesPlayers = os
  .route({
    method: 'GET',
    path: '/games/players',
    tags: ['games'],
    summary: 'Player game stats',
    description: 'Player stats broken down by game',
    successDescription: 'successful operation',
  })
  .input(
    type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2001'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'seasonType?': type('string'),
      'team?': type('string'),
      'conference?': type('string'),
      'category?': type('string'),
      'gameId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PlayerGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesTeams = os
  .route({
    method: 'GET',
    path: '/games/teams',
    tags: ['games'],
    summary: 'Team game stats',
    description: 'Team stats broken down by game',
    successDescription: 'successful operation',
  })
  .input(
    type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2001'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'seasonType?': type('string'),
      'team?': type('string'),
      'conference?': type('string'),
      'gameId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'classification?': type('string'),
    }),
  )
  .output(type(TeamGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesWeather = os
  .route({
    method: 'GET',
    path: '/games/weather',
    tags: ['games'],
    summary: 'Game weather information (Patreon only)',
    description: 'Weather information for the hour of kickoff',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'gameId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2001'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'seasonType?': type('string'),
      'team?': type('string'),
      'conference?': type('string'),
      'classification?': type('string'),
    }),
  )
  .output(type(GameWeatherSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
