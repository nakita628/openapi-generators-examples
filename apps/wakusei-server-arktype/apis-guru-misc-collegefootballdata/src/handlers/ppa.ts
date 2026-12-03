import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GamePPASchema,
  PlayerGamePPASchema,
  PlayerSeasonPPASchema,
  PredictedPointsSchema,
  TeamPPASchema,
} from '../components'

export const getPpaGames = os
  .route({
    method: 'GET',
    path: '/ppa/games',
    tags: ['metrics'],
    summary: 'Team Predicated Points Added (PPA/EPA) by game',
    description: 'Predicted Points Added (PPA) by game',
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
      'team?': type('string'),
      'conference?': type('string'),
      'excludeGarbageTime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'seasonType?': type('string'),
    }),
  )
  .output(type(GamePPASchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPpaPlayersGames = os
  .route({
    method: 'GET',
    path: '/ppa/players/games',
    tags: ['metrics'],
    summary: 'Player Predicated Points Added (PPA/EPA) broken down by game',
    description: 'Predicted Points Added (PPA) by player game',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2013'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'team?': type('string'),
      'position?': type('string'),
      'playerId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'threshold?': type('string'),
      'excludeGarbageTime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'seasonType?': type('string'),
    }),
  )
  .output(type(PlayerGamePPASchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPpaPlayersSeason = os
  .route({
    method: 'GET',
    path: '/ppa/players/season',
    tags: ['metrics'],
    summary: 'Player Predicated Points Added (PPA/EPA) broken down by season',
    description: 'Predicted Points Added (PPA) by player season',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2013'),
      'team?': type('string'),
      'conference?': type('string'),
      'position?': type('string'),
      'playerId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'threshold?': type('string'),
      'excludeGarbageTime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PlayerSeasonPPASchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPpaPredicted = os
  .route({
    method: 'GET',
    path: '/ppa/predicted',
    tags: ['metrics'],
    summary: 'Predicted Points (i.e. Expected Points or EP)',
    description: 'Predicted Points',
    successDescription: 'successful operation',
  })
  .input(
    type({
      down: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
      distance: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
    }),
  )
  .output(type(PredictedPointsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPpaTeams = os
  .route({
    method: 'GET',
    path: '/ppa/teams',
    tags: ['metrics'],
    summary: 'Predicted Points Added (PPA/EPA) data by team',
    description: 'Predicted Points Added (PPA)',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2001'),
      'team?': type('string'),
      'conference?': type('string'),
      'excludeGarbageTime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(TeamPPASchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
