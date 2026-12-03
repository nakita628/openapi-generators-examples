import { os } from '@orpc/server'
import { type } from 'arktype'
import { RankingWeekSchema } from '../components'

export const getRankings = os
  .route({
    method: 'GET',
    path: '/rankings',
    tags: ['rankings'],
    summary: 'Historical polls and rankings',
    description: 'Poll rankings',
    successDescription: 'successful operation',
  })
  .input(
    type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1936'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'seasonType?': type('string'),
    }),
  )
  .output(type(RankingWeekSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
