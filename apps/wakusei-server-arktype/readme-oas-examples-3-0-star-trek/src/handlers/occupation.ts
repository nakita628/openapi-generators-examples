import { os } from '@orpc/server'
import { type } from 'arktype'
import { OccupationBaseResponseSchema, OccupationFullResponseSchema } from '../components'

export const getOccupation = os
  .route({
    method: 'GET',
    path: '/occupation',
    tags: ['Occupation'],
    description: 'Retrival of a single occupation',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(OccupationFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupationSearch = os
  .route({
    method: 'GET',
    path: '/occupation/search',
    tags: ['Occupation'],
    description: 'Pagination over occupations',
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
  .output(OccupationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOccupationSearch = os
  .route({
    method: 'POST',
    path: '/occupation/search',
    tags: ['Occupation'],
    description: 'Searching occupations',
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
  .output(OccupationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
