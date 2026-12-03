import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConflictBaseResponseSchema, ConflictFullResponseSchema } from '../components'

export const getConflict = os
  .route({
    method: 'GET',
    path: '/conflict',
    tags: ['Conflict'],
    description: 'Retrival of a single conflict',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(ConflictFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConflictSearch = os
  .route({
    method: 'GET',
    path: '/conflict/search',
    tags: ['Conflict'],
    description: 'Pagination over conflicts',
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
  .output(ConflictBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConflictSearch = os
  .route({
    method: 'POST',
    path: '/conflict/search',
    tags: ['Conflict'],
    description: 'Searching conflicts',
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
  .output(ConflictBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
