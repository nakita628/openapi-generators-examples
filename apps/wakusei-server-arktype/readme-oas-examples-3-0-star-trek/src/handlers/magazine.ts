import { os } from '@orpc/server'
import { type } from 'arktype'
import { MagazineBaseResponseSchema, MagazineFullResponseSchema } from '../components'

export const getMagazine = os
  .route({
    method: 'GET',
    path: '/magazine',
    tags: ['Magazine'],
    description: 'Retrival of a single magazine',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(MagazineFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMagazineSearch = os
  .route({
    method: 'GET',
    path: '/magazine/search',
    tags: ['Magazine'],
    description: 'Pagination over magazines',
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
  .output(MagazineBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMagazineSearch = os
  .route({
    method: 'POST',
    path: '/magazine/search',
    tags: ['Magazine'],
    description: 'Searching magazines',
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
  .output(MagazineBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
