import { os } from '@orpc/server'
import { type } from 'arktype'
import { MagazineSeriesBaseResponseSchema, MagazineSeriesFullResponseSchema } from '../components'

export const getMagazineSeries = os
  .route({
    method: 'GET',
    path: '/magazineSeries',
    tags: ['MagazineSeries'],
    description: 'Retrival of a single magazine series',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(MagazineSeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMagazineSeriesSearch = os
  .route({
    method: 'GET',
    path: '/magazineSeries/search',
    tags: ['MagazineSeries'],
    description: 'Pagination over magazine series',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': type('string'),
    }),
  )
  .output(MagazineSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMagazineSeriesSearch = os
  .route({
    method: 'POST',
    path: '/magazineSeries/search',
    tags: ['MagazineSeries'],
    description: 'Searching magazine series',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
      'apiKey?': type('string'),
    }),
  )
  .output(MagazineSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
