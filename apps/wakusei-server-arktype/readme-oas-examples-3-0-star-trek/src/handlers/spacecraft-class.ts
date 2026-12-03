import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpacecraftClassBaseResponseSchema, SpacecraftClassFullResponseSchema } from '../components'

export const getSpacecraftClass = os
  .route({
    method: 'GET',
    path: '/spacecraftClass',
    tags: ['SpacecraftClass'],
    description: 'Retrival of a single spacecraft class',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(SpacecraftClassFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacecraftClassSearch = os
  .route({
    method: 'GET',
    path: '/spacecraftClass/search',
    tags: ['SpacecraftClass'],
    description: 'Pagination over spacecraft classes',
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
  .output(SpacecraftClassBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacecraftClassSearch = os
  .route({
    method: 'POST',
    path: '/spacecraftClass/search',
    tags: ['SpacecraftClass'],
    description: 'Searching spacecraft classes',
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
  .output(SpacecraftClassBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
