import { os } from '@orpc/server'
import { type } from 'arktype'
import { TeamTalentSchema } from '../components'

export const getTalent = os
  .route({
    method: 'GET',
    path: '/talent',
    tags: ['teams'],
    summary: 'Team talent composite rankings',
    description: 'Team talent composite',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2015'),
    }),
  )
  .output(type(TeamTalentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
