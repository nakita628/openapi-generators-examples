import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSourceIds = os
  .route({
    method: 'GET',
    path: '/{source_ids}',
    tags: ['crate::srv'],
    successDescription: 'TileJSON 3.0.0 metadata for the requested source(s)',
  })
  .input(type({ source_ids: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourceIdsZXY = os
  .route({
    method: 'GET',
    path: '/{source_ids}/{z}/{x}/{y}',
    tags: ['crate::srv'],
    successDescription: 'Encoded vector or raster tile',
  })
  .input(
    type({
      source_ids: type('string'),
      z: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      x: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      y: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
