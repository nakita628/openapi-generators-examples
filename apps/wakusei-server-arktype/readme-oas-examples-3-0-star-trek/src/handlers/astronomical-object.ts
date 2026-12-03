import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
} from '../components'

export const getAstronomicalObject = os
  .route({
    method: 'GET',
    path: '/astronomicalObject',
    tags: ['AstronomicalObject'],
    description: 'Retrival of a single astronomical object',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(AstronomicalObjectFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAstronomicalObjectSearch = os
  .route({
    method: 'GET',
    path: '/astronomicalObject/search',
    tags: ['AstronomicalObject'],
    description: 'Pagination over astronomical objects',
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
  .output(AstronomicalObjectBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAstronomicalObjectSearch = os
  .route({
    method: 'POST',
    path: '/astronomicalObject/search',
    tags: ['AstronomicalObject'],
    description: 'Searching astronomical objects',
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
  .output(AstronomicalObjectBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
