import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PlayerSearchResultSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  ReturningProductionSchema,
} from '../components'

export const getPlayerPortal = os
  .route({
    method: 'GET',
    path: '/player/portal',
    tags: ['players'],
    summary: 'Transfer portal by season',
    description: 'Transfer portal by season',
    successDescription: 'successful operation',
  })
  .input(
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PortalPlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayerReturning = os
  .route({
    method: 'GET',
    path: '/player/returning',
    tags: ['players'],
    summary: 'Team returning production metrics',
    description: 'Returning production metrics',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2014'),
      'team?': type('string'),
      'conference?': type('string'),
    }),
  )
  .output(type(ReturningProductionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayerSearch = os
  .route({
    method: 'GET',
    path: '/player/search',
    tags: ['players'],
    summary: 'Search for player information',
    description: 'Search for players',
    successDescription: 'successful operation',
  })
  .input(
    type({
      searchTerm: type('string'),
      'position?': type('string'),
      'team?': type('string'),
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2001'),
    }),
  )
  .output(type(PlayerSearchResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayerUsage = os
  .route({
    method: 'GET',
    path: '/player/usage',
    tags: ['players'],
    summary: 'Player usage metrics broken down by season',
    description: 'Player usage metrics by season',
    successDescription: 'successful operation',
  })
  .input(
    type({
      year: type('string')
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
      'excludeGarbageTime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PlayerUsageSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
