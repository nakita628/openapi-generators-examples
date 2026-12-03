import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PositionGroupRecruitingRatingSchema,
  RecruitSchema,
  TeamRecruitingRankSchema,
} from '../components'

export const getRecruitingGroups = os
  .route({
    method: 'GET',
    path: '/recruiting/groups',
    tags: ['recruiting'],
    summary: 'Recruit position group ratings',
    description: 'Gets a list of aggregated statistics by team and position grouping',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'startYear?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000'),
      'endYear?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000'),
      'team?': type('string'),
      'conference?': type('string'),
    }),
  )
  .output(type(PositionGroupRecruitingRatingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecruitingPlayers = os
  .route({
    method: 'GET',
    path: '/recruiting/players',
    tags: ['recruiting'],
    summary: 'Player recruiting ratings and rankings',
    description:
      'Get player recruiting rankings and data. Requires either a year or team to be specified.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000'),
      'classification?': type('string'),
      'position?': type('string'),
      'state?': type('string'),
      'team?': type('string'),
    }),
  )
  .output(type(RecruitSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecruitingTeams = os
  .route({
    method: 'GET',
    path: '/recruiting/teams',
    tags: ['recruiting'],
    summary: 'Team recruiting rankings and ratings',
    description: 'Team recruiting rankings',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2000'),
      'team?': type('string'),
    }),
  )
  .output(type(TeamRecruitingRankSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
