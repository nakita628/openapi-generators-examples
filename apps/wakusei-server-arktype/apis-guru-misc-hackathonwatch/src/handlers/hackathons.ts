import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHackathonsComingJson = os
  .route({
    method: 'GET',
    path: '/hackathons/coming.json',
    tags: ['hackathons'],
    summary: 'Return a list of coming hackathons',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHackathonsIdJson = os
  .route({
    method: 'GET',
    path: '/hackathons/{id}.json',
    tags: ['hackathons'],
    summary: 'Return the detail of a given hackathon',
    successDescription: 'No response was specified',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
