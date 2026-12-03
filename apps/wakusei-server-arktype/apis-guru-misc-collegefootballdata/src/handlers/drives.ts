import { os } from '@orpc/server'
import { type } from 'arktype'
import { DriveSchema } from '../components'

export const getDrives = os
  .route({
    method: 'GET',
    path: '/drives',
    tags: ['drives'],
    summary: 'Drive data and results',
    description: 'Get game drives',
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
      'week?': type('string')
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
      'classification?': type('string'),
    }),
  )
  .output(type(DriveSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
