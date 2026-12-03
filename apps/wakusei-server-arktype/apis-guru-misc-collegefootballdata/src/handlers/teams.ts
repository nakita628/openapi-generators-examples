import { os } from '@orpc/server'
import { type } from 'arktype'
import { TeamMatchupSchema, TeamSchema } from '../components'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['teams'],
    summary: 'Team information',
    description: 'Get team information',
    successDescription: 'successful operation',
  })
  .input(type({ 'conference?': type('string') }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsFbs = os
  .route({
    method: 'GET',
    path: '/teams/fbs',
    tags: ['teams'],
    summary: 'FBS team list',
    description: 'Information on major division teams',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1869'),
    }),
  )
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsMatchup = os
  .route({
    method: 'GET',
    path: '/teams/matchup',
    tags: ['teams'],
    summary: 'Team matchup history',
    description: 'Matchup history',
    successDescription: 'successful operation',
  })
  .input(
    type({
      team1: type('string'),
      team2: type('string'),
      'minYear?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1869'),
      'maxYear?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1869'),
    }),
  )
  .output(TeamMatchupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
