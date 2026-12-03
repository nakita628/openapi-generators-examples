import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpacecraftBaseResponseSchema, SpacecraftFullResponseSchema } from '../components'

export const getSpacecraft = os
  .route({
    method: 'GET',
    path: '/spacecraft',
    tags: ['Spacecraft'],
    description: 'Retrival of a single spacecraft',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(SpacecraftFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacecraftSearch = os
  .route({
    method: 'GET',
    path: '/spacecraft/search',
    tags: ['Spacecraft'],
    description: 'Pagination over spacecrafts',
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
  .output(SpacecraftBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacecraftSearch = os
  .route({
    method: 'POST',
    path: '/spacecraft/search',
    tags: ['Spacecraft'],
    description: 'Searching spacecrafts',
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
  .output(SpacecraftBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
