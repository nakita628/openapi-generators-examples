import { os } from '@orpc/server'
import { type } from 'arktype'
import { TeamRecordSchema } from '../components'

export const getRecords = os
  .route({
    method: 'GET',
    path: '/records',
    tags: ['games'],
    summary: 'Team records',
    description: 'Get team records by year',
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
      'team?': type('string'),
      'conference?': type('string'),
    }),
  )
  .output(type(TeamRecordSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
