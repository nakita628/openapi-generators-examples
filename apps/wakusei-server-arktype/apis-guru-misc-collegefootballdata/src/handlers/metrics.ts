import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlayWPSchema, PregameWPSchema } from '../components'

export const getMetricsWp = os
  .route({
    method: 'GET',
    path: '/metrics/wp',
    tags: ['metrics'],
    summary: 'Win probability chart data',
    description: 'Win probability data',
    successDescription: 'successful operation',
  })
  .input(
    type({
      gameId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PlayWPSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWpPregame = os
  .route({
    method: 'GET',
    path: '/metrics/wp/pregame',
    tags: ['metrics'],
    summary: 'Pregame win probability data',
    description: 'Pregame win probabilities',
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
      'seasonType?': type('string'),
    }),
  )
  .output(type(PregameWPSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
