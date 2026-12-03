import { os } from '@orpc/server'
import { type } from 'arktype'
import { LiteratureBaseResponseSchema, LiteratureFullResponseSchema } from '../components'

export const getLiterature = os
  .route({
    method: 'GET',
    path: '/literature',
    tags: ['Literature'],
    description: 'Retrival of a single literature',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(LiteratureFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiteratureSearch = os
  .route({
    method: 'GET',
    path: '/literature/search',
    tags: ['Literature'],
    description: 'Pagination over literature',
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
  .output(LiteratureBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiteratureSearch = os
  .route({
    method: 'POST',
    path: '/literature/search',
    tags: ['Literature'],
    description: 'Searching literature',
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
  .output(LiteratureBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
