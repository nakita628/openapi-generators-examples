import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStrainsAll = os
  .route({
    method: 'GET',
    path: '/strains/all',
    tags: ['Rat Strain'],
    summary: 'Return all active strains in RGD',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStrainsChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/strains/{chr}/{start}/{stop}/{mapKey}',
    tags: ['Rat Strain'],
    summary: 'Return all active strains by position',
  })
  .input(
    type({
      chr: type('string'),
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStrainsRgdId = os
  .route({
    method: 'GET',
    path: '/strains/{rgdId}',
    tags: ['Rat Strain'],
    summary: 'Return a strain by RGD ID',
  })
  .input(
    type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
