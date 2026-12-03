import { os } from '@orpc/server'
import { type } from 'arktype'
import { CoachSchema } from '../components'

export const getCoaches = os
  .route({
    method: 'GET',
    path: '/coaches',
    tags: ['coaches'],
    summary: 'Coaching records and history',
    description: 'Coaching history',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'firstName?': type('string'),
      'lastName?': type('string'),
      'team?': type('string'),
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1869'),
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
  .output(type(CoachSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
