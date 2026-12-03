import { os } from '@orpc/server'
import { type } from 'arktype'
import { TitleBaseResponseSchema, TitleFullResponseSchema } from '../components'

export const getTitle = os
  .route({
    method: 'GET',
    path: '/title',
    tags: ['Title'],
    description: 'Retrival of a single title',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(TitleFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTitleSearch = os
  .route({
    method: 'GET',
    path: '/title/search',
    tags: ['Title'],
    description: 'Pagination over titles',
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
  .output(TitleBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTitleSearch = os
  .route({
    method: 'POST',
    path: '/title/search',
    tags: ['Title'],
    description: 'Searching titles',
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
  .output(TitleBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
