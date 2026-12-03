import { os } from '@orpc/server'
import { type } from 'arktype'
import { BookCollectionBaseResponseSchema, BookCollectionFullResponseSchema } from '../components'

export const getBookCollection = os
  .route({
    method: 'GET',
    path: '/bookCollection',
    tags: ['BookCollection'],
    description: 'Retrival of a single book collection',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(BookCollectionFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookCollectionSearch = os
  .route({
    method: 'GET',
    path: '/bookCollection/search',
    tags: ['BookCollection'],
    description: 'Pagination over book collections',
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
  .output(BookCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookCollectionSearch = os
  .route({
    method: 'POST',
    path: '/bookCollection/search',
    tags: ['BookCollection'],
    description: 'Searching book collections',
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
  .output(BookCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
