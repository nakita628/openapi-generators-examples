import { os } from '@orpc/server'
import { type } from 'arktype'
import { GameLinesSchema } from '../components'

export const getLines = os
  .route({
    method: 'GET',
    path: '/lines',
    tags: ['betting'],
    summary: 'Betting lines',
    description: 'Closing betting lines',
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
        .to('number.integer >= 2013'),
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
    }),
  )
  .output(type(GameLinesSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
