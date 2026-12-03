import { os } from '@orpc/server'
import { type } from 'arktype'
import { CharacterBaseResponseSchema, CharacterFullResponseSchema } from '../components'

export const getCharacter = os
  .route({
    method: 'GET',
    path: '/character',
    tags: ['Character'],
    description: 'Retrival of a single character',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(CharacterFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharacterSearch = os
  .route({
    method: 'GET',
    path: '/character/search',
    tags: ['Character'],
    description: 'Pagination over characters',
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
  .output(CharacterBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCharacterSearch = os
  .route({
    method: 'POST',
    path: '/character/search',
    tags: ['Character'],
    description: 'Searching characters',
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
  .output(CharacterBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
