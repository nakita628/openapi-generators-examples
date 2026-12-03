import { os } from '@orpc/server'
import { type } from 'arktype'
import { BookSeriesBaseResponseSchema, BookSeriesFullResponseSchema } from '../components'

export const getBookSeries = os
  .route({
    method: 'GET',
    path: '/bookSeries',
    tags: ['BookSeries'],
    description: 'Retrival of a single book series',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(BookSeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookSeriesSearch = os
  .route({
    method: 'GET',
    path: '/bookSeries/search',
    tags: ['BookSeries'],
    description: 'Pagination over book series',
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
  .output(BookSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookSeriesSearch = os
  .route({
    method: 'POST',
    path: '/bookSeries/search',
    tags: ['BookSeries'],
    description: 'Searching book series',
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
  .output(BookSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
