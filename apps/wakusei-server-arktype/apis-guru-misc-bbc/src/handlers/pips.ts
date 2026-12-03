import { os } from '@orpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

export const getPips = os
  .route({
    method: 'GET',
    path: '/pips',
    tags: ['feeds'],
    summary: 'Look inside pips entities',
    description: 'Look inside pips entities',
    successDescription: 'Nitro response',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'q?': type('string'),
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
