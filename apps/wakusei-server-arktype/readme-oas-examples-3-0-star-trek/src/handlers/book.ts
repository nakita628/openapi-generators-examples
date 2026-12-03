import { os } from '@orpc/server'
import { type } from 'arktype'
import { BookBaseResponseSchema, BookFullResponseSchema } from '../components'

export const getBook = os
  .route({ method: 'GET', path: '/book', tags: ['Book'], description: 'Retrival of a single book' })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(BookFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookSearch = os
  .route({
    method: 'GET',
    path: '/book/search',
    tags: ['Book'],
    description: 'Pagination over books',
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
  .output(BookBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookSearch = os
  .route({ method: 'POST', path: '/book/search', tags: ['Book'], description: 'Searching books' })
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
  .output(BookBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
