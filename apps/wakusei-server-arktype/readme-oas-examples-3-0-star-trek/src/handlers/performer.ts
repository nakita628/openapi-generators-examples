import { os } from '@orpc/server'
import { type } from 'arktype'
import { PerformerBaseResponseSchema, PerformerFullResponseSchema } from '../components'

export const getPerformer = os
  .route({
    method: 'GET',
    path: '/performer',
    tags: ['Performer'],
    description: 'Retrival of a single performer',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(PerformerFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPerformerSearch = os
  .route({
    method: 'GET',
    path: '/performer/search',
    tags: ['Performer'],
    description: 'Pagination over performers',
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
  .output(PerformerBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPerformerSearch = os
  .route({
    method: 'POST',
    path: '/performer/search',
    tags: ['Performer'],
    description: 'Searching performers',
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
  .output(PerformerBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
