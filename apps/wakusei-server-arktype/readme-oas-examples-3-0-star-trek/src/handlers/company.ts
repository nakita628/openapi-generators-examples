import { os } from '@orpc/server'
import { type } from 'arktype'
import { CompanyBaseResponseSchema, CompanyFullResponseSchema } from '../components'

export const getCompany = os
  .route({
    method: 'GET',
    path: '/company',
    tags: ['Company'],
    description: 'Retrival of a single company',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(CompanyFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanySearch = os
  .route({
    method: 'GET',
    path: '/company/search',
    tags: ['Company'],
    description: 'Pagination over companies',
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
  .output(CompanyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanySearch = os
  .route({
    method: 'POST',
    path: '/company/search',
    tags: ['Company'],
    description: 'Searching companies',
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
  .output(CompanyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
