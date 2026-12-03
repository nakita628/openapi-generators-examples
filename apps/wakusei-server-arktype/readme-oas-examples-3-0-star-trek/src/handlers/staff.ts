import { os } from '@orpc/server'
import { type } from 'arktype'
import { StaffBaseResponseSchema, StaffFullResponseSchema } from '../components'

export const getStaff = os
  .route({
    method: 'GET',
    path: '/staff',
    tags: ['Staff'],
    description: 'Retrival of a single staff',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(StaffFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStaffSearch = os
  .route({
    method: 'GET',
    path: '/staff/search',
    tags: ['Staff'],
    description: 'Pagination over staff',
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
  .output(StaffBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStaffSearch = os
  .route({ method: 'POST', path: '/staff/search', tags: ['Staff'], description: 'Searching staff' })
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
  .output(StaffBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
