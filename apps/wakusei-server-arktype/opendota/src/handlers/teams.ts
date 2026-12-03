import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['teams'],
    summary: 'GET /teams',
    description: 'Get team data',
    successDescription: 'Success',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}',
    tags: ['teams'],
    summary: 'GET /teams/{team_id}',
    description: 'Get data for a team',
    successDescription: 'Success',
  })
  .input(
    type({
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMatches = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}/matches',
    tags: ['teams'],
    summary: 'GET /teams/{team_id}/matches',
    description: 'Get matches for a team',
    successDescription: 'Success',
  })
  .input(
    type({
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPlayers = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}/players',
    tags: ['teams'],
    summary: 'GET /teams/{team_id}/players',
    description: 'Get players who have played for a team',
    successDescription: 'Success',
  })
  .input(
    type({
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdHeroes = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}/heroes',
    tags: ['teams'],
    summary: 'GET /teams/{team_id}/heroes',
    description: 'Get heroes for a team',
    successDescription: 'Success',
  })
  .input(
    type({
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
