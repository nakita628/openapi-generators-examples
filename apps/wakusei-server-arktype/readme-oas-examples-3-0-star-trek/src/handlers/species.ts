import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpeciesBaseResponseSchema, SpeciesFullResponseSchema } from '../components'

export const getSpecies = os
  .route({
    method: 'GET',
    path: '/species',
    tags: ['Species'],
    description: 'Retrival of a single species',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(SpeciesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpeciesSearch = os
  .route({
    method: 'GET',
    path: '/species/search',
    tags: ['Species'],
    description: 'Pagination over species',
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
  .output(SpeciesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpeciesSearch = os
  .route({
    method: 'POST',
    path: '/species/search',
    tags: ['Species'],
    description: 'Searching species',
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
  .output(SpeciesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
