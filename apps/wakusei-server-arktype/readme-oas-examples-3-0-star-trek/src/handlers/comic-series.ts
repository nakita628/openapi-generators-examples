import { os } from '@orpc/server'
import { type } from 'arktype'
import { ComicSeriesBaseResponseSchema, ComicSeriesFullResponseSchema } from '../components'

export const getComicSeries = os
  .route({
    method: 'GET',
    path: '/comicSeries',
    tags: ['ComicSeries'],
    description: 'Retrival of a single comic series',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(ComicSeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicSeriesSearch = os
  .route({
    method: 'GET',
    path: '/comicSeries/search',
    tags: ['ComicSeries'],
    description: 'Pagination over comic series',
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
  .output(ComicSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicSeriesSearch = os
  .route({
    method: 'POST',
    path: '/comicSeries/search',
    tags: ['ComicSeries'],
    description: 'Searching comic series',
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
  .output(ComicSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
