import { os } from '@orpc/server'
import { type } from 'arktype'
import { WeaponBaseResponseSchema, WeaponFullResponseSchema } from '../components'

export const getWeapon = os
  .route({
    method: 'GET',
    path: '/weapon',
    tags: ['Weapon'],
    description: 'Retrival of a single weapon',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(WeaponFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWeaponSearch = os
  .route({
    method: 'GET',
    path: '/weapon/search',
    tags: ['Weapon'],
    description: 'Pagination over weapons',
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
  .output(WeaponBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWeaponSearch = os
  .route({
    method: 'POST',
    path: '/weapon/search',
    tags: ['Weapon'],
    description: 'Searching weapons',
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
  .output(WeaponBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
