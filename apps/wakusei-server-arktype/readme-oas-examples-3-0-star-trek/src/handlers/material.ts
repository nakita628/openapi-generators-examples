import { os } from '@orpc/server'
import { type } from 'arktype'
import { MaterialBaseResponseSchema, MaterialFullResponseSchema } from '../components'

export const getMaterial = os
  .route({
    method: 'GET',
    path: '/material',
    tags: ['Material'],
    description: 'Retrival of a single material',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(MaterialFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMaterialSearch = os
  .route({
    method: 'GET',
    path: '/material/search',
    tags: ['Material'],
    description: 'Pagination over materials',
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
  .output(MaterialBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMaterialSearch = os
  .route({
    method: 'POST',
    path: '/material/search',
    tags: ['Material'],
    description: 'Searching materials',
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
  .output(MaterialBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
