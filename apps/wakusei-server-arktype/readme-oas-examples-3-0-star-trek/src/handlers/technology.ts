import { os } from '@orpc/server'
import { type } from 'arktype'
import { TechnologyBaseResponseSchema, TechnologyFullResponseSchema } from '../components'

export const getTechnology = os
  .route({
    method: 'GET',
    path: '/technology',
    tags: ['Technology'],
    description: 'Retrival of a single technology',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(TechnologyFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechnologySearch = os
  .route({
    method: 'GET',
    path: '/technology/search',
    tags: ['Technology'],
    description: 'Pagination over technology',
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
  .output(TechnologyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTechnologySearch = os
  .route({
    method: 'POST',
    path: '/technology/search',
    tags: ['Technology'],
    description: 'Searching technology',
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
  .output(TechnologyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
