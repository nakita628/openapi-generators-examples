import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
} from '../components'

export const getCollectionId = os
  .route({
    method: 'GET',
    path: '/collection/{id}',
    tags: ['Collection'],
    summary: 'Gets a recipe collection. A recipe collection is a curated set of recipes.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rpp?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pg?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sessionForLogging?': type('string'),
    }),
  )
  .output(BigOvenModelAPI2RecipeSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionIdMeta = os
  .route({
    method: 'GET',
    path: '/collection/{id}/meta',
    tags: ['Collection'],
    summary: 'Gets a recipe collection metadata. A recipe collection is a curated set of recipes.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BigOvenModelAPI2CollectionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
