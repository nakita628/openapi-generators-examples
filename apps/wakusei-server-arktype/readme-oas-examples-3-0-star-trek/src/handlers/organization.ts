import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrganizationBaseResponseSchema, OrganizationFullResponseSchema } from '../components'

export const getOrganization = os
  .route({
    method: 'GET',
    path: '/organization',
    tags: ['Organization'],
    description: 'Retrival of a single organization',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(OrganizationFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationSearch = os
  .route({
    method: 'GET',
    path: '/organization/search',
    tags: ['Organization'],
    description: 'Pagination over organizations',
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
  .output(OrganizationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationSearch = os
  .route({
    method: 'POST',
    path: '/organization/search',
    tags: ['Organization'],
    description: 'Searching organizations',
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
  .output(OrganizationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
