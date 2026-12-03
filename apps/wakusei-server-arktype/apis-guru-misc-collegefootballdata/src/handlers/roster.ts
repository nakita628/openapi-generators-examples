import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlayerSchema } from '../components'

export const getRoster = os
  .route({
    method: 'GET',
    path: '/roster',
    tags: ['teams'],
    summary: 'Team rosters',
    description: 'Roster data',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'team?': type('string'),
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2009'),
    }),
  )
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
