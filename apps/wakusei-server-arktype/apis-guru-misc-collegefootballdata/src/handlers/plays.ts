import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlaySchema } from '../components'

export const getPlays = os
  .route({
    method: 'GET',
    path: '/plays',
    tags: ['plays'],
    summary: 'Play by play data',
    description: 'Get play data and results',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'seasonType?': type('string'),
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2001'),
      week: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'team?': type('string'),
      'offense?': type('string'),
      'defense?': type('string'),
      'conference?': type('string'),
      'offenseConference?': type('string'),
      'defenseConference?': type('string'),
      'playType?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'classification?': type('string'),
    }),
  )
  .output(type(PlaySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
