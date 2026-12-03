import { os } from '@orpc/server'
import { type } from 'arktype'
import { ComicsBaseResponseSchema, ComicsFullResponseSchema } from '../components'

export const getComics = os
  .route({
    method: 'GET',
    path: '/comics',
    tags: ['Comics'],
    description: 'Retrival of a single comics',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(ComicsFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicsSearch = os
  .route({
    method: 'GET',
    path: '/comics/search',
    tags: ['Comics'],
    description: 'Pagination over comics',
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
  .output(ComicsBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicsSearch = os
  .route({
    method: 'POST',
    path: '/comics/search',
    tags: ['Comics'],
    description: 'Searching comics',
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
  .output(ComicsBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
