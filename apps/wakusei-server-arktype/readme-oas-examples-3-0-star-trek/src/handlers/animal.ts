import { os } from '@orpc/server'
import { type } from 'arktype'
import { AnimalBaseResponseSchema, AnimalFullResponseSchema } from '../components'

export const getAnimal = os
  .route({
    method: 'GET',
    path: '/animal',
    tags: ['Animal'],
    description: 'Retrival of a single animal',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(AnimalFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimalSearch = os
  .route({
    method: 'GET',
    path: '/animal/search',
    tags: ['Animal'],
    description: 'Pagination over animals',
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
  .output(AnimalBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnimalSearch = os
  .route({
    method: 'POST',
    path: '/animal/search',
    tags: ['Animal'],
    description: 'Searching animals',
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
  .output(AnimalBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
