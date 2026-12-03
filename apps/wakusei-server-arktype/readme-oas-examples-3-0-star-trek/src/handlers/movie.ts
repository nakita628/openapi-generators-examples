import { os } from '@orpc/server'
import { type } from 'arktype'
import { MovieBaseResponseSchema, MovieFullResponseSchema } from '../components'

export const getMovie = os
  .route({
    method: 'GET',
    path: '/movie',
    tags: ['Movie'],
    description: 'Retrival of a single movie',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(MovieFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMovieSearch = os
  .route({
    method: 'GET',
    path: '/movie/search',
    tags: ['Movie'],
    description: 'Pagination over movies',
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
  .output(MovieBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMovieSearch = os
  .route({
    method: 'POST',
    path: '/movie/search',
    tags: ['Movie'],
    description: 'Searching movies',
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
  .output(MovieBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
