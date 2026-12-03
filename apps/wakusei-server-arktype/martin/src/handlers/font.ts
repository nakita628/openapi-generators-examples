import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFontFontstackStartEnd = os
  .route({
    method: 'GET',
    path: '/font/{fontstack}/{start}-{end}',
    tags: ['crate::srv'],
    successDescription: 'Glyph PBF range',
  })
  .input(
    type({
      fontstack: type('string'),
      start: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      end: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
