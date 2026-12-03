import { os } from '@orpc/server'
import { type } from 'arktype'
import { SeasonBaseResponseSchema, SeasonFullResponseSchema } from '../components'

export const getSeason = os
  .route({
    method: 'GET',
    path: '/season',
    tags: ['Season'],
    description: 'Retrival of a single season',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(SeasonFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeasonSearch = os
  .route({
    method: 'GET',
    path: '/season/search',
    tags: ['Season'],
    description: 'Pagination over seasons',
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
  .output(SeasonBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeasonSearch = os
  .route({
    method: 'POST',
    path: '/season/search',
    tags: ['Season'],
    description: 'Searching seasons',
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
  .output(SeasonBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
