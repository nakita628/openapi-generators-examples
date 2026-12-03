import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  PlayerSeasonStatSchema,
  TeamSeasonStatSchema,
} from '../components'

export const getStatsCategories = os
  .route({
    method: 'GET',
    path: '/stats/categories',
    tags: ['stats'],
    summary: 'Team stat categories',
    description: 'Stat category list',
    successDescription: 'successful operation',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsGameAdvanced = os
  .route({
    method: 'GET',
    path: '/stats/game/advanced',
    tags: ['stats'],
    summary: 'Advanced team metrics by game',
    description: 'Advanced team game stats',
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
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'team?': type('string'),
      'opponent?': type('string'),
      'excludeGarbageTime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'seasonType?': type('string'),
    }),
  )
  .output(type(AdvancedGameStatSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsPlayerSeason = os
  .route({
    method: 'GET',
    path: '/stats/player/season',
    tags: ['players'],
    summary: 'Player stats by season',
    description: 'Season player stats',
    successDescription: 'successful operation',
  })
  .input(
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'team?': type('string'),
      'conference?': type('string'),
      'startWeek?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endWeek?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'seasonType?': type('string'),
      'category?': type('string'),
    }),
  )
  .output(type(PlayerSeasonStatSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsSeason = os
  .route({
    method: 'GET',
    path: '/stats/season',
    tags: ['stats'],
    summary: 'Team statistics by season',
    description: 'Team season stats',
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
      'startWeek?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'endWeek?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
    }),
  )
  .output(type(TeamSeasonStatSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsSeasonAdvanced = os
  .route({
    method: 'GET',
    path: '/stats/season/advanced',
    tags: ['stats'],
    summary: 'Advanced team metrics by season',
    description: 'Advanced team season stats',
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
      'excludeGarbageTime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'startWeek?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'endWeek?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
    }),
  )
  .output(type(AdvancedSeasonStatSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
