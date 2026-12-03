import { os } from '@orpc/server'
import { type } from 'arktype'
import { SeriesBaseResponseSchema, SeriesFullResponseSchema } from '../components'

export const getSeries = os
  .route({
    method: 'GET',
    path: '/series',
    tags: ['Series'],
    description: 'Retrival of a single series',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(SeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSearch = os
  .route({
    method: 'GET',
    path: '/series/search',
    tags: ['Series'],
    description: 'Pagination over series',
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
  .output(SeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesSearch = os
  .route({
    method: 'POST',
    path: '/series/search',
    tags: ['Series'],
    description: 'Searching series',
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
  .output(SeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
