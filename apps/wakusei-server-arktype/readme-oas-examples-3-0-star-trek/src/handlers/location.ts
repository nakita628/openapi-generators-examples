import { os } from '@orpc/server'
import { type } from 'arktype'
import { LocationBaseResponseSchema, LocationFullResponseSchema } from '../components'

export const getLocation = os
  .route({
    method: 'GET',
    path: '/location',
    tags: ['Location'],
    description: 'Retrival of a single location',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(LocationFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationSearch = os
  .route({
    method: 'GET',
    path: '/location/search',
    tags: ['Location'],
    description: 'Pagination over locations',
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
  .output(LocationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationSearch = os
  .route({
    method: 'POST',
    path: '/location/search',
    tags: ['Location'],
    description: 'Searching locations',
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
  .output(LocationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
