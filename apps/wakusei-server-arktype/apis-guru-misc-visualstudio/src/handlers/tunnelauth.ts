import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTunnelauth = os
  .route({
    method: 'GET',
    path: '/tunnelauth',
    tags: ['Authentication'],
    successDescription: 'Success',
  })
  .input(
    type({
      'id?': type('string'),
      'cluster?': type('string'),
      'name?': type('string'),
      'port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pb?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTunnelauth = os
  .route({
    method: 'POST',
    path: '/tunnelauth',
    tags: ['Authentication'],
    successDescription: 'Success',
  })
  .input(
    type({
      'op?': type('string'),
      'id?': type('string'),
      'cluster?': type('string'),
      'name?': type('string'),
      'port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
