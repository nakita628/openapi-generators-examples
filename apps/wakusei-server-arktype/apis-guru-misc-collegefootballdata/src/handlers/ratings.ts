import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConferenceSPRatingSchema,
  TeamEloRatingSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
} from '../components'

export const getRatingsElo = os
  .route({
    method: 'GET',
    path: '/ratings/elo',
    tags: ['ratings'],
    summary: 'Historical Elo ratings',
    description: 'Elo rating data',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'week?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'team?': type('string'),
      'conference?': type('string'),
    }),
  )
  .output(type(TeamEloRatingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRatingsSp = os
  .route({
    method: 'GET',
    path: '/ratings/sp',
    tags: ['ratings'],
    summary: 'Historical SP+ ratings',
    description: 'SP+ rating data',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1970'),
      'team?': type('string'),
    }),
  )
  .output(type(TeamSPRatingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRatingsSpConferences = os
  .route({
    method: 'GET',
    path: '/ratings/sp/conferences',
    tags: ['ratings'],
    summary: 'Historical SP+ ratings by conference',
    description: 'Get average SP+ historical rating data by conference',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1970'),
      'conference?': type('string'),
    }),
  )
  .output(type(ConferenceSPRatingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRatingsSrs = os
  .route({
    method: 'GET',
    path: '/ratings/srs',
    tags: ['ratings'],
    summary: 'Historical SRS ratings',
    description: 'SRS rating data (requires either a year or team specified)',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1897'),
      'team?': type('string'),
      'conference?': type('string'),
    }),
  )
  .output(type(TeamSRSRatingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
