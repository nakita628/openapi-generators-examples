import { os } from '@orpc/server'
import { type } from 'arktype'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../components'

export const getAquifers = os
  .route({
    method: 'GET',
    path: '/aquifers/',
    tags: ['aquifers'],
    description: 'return a list of aquifers',
  })
  .input(
    type({
      'aquifer_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquifersNames = os
  .route({
    method: 'GET',
    path: '/aquifers/names/',
    tags: ['aquifers'],
    description: 'List all aquifers in a simplified format',
  })
  .input(type({ 'search?': type('string') }))
  .output(type(AquiferSerializerBasicSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquifersAquiferId = os
  .route({
    method: 'GET',
    path: '/aquifers/{aquifer_id}/',
    tags: ['aquifers'],
    description: 'return details of aquifers',
  })
  .input(
    type({
      aquifer_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(AquiferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAquifersAquiferIdFiles = os
  .route({
    method: 'GET',
    path: '/aquifers/{aquifer_id}/files',
    tags: ['aquifers'],
    description: 'list files found for the aquifer identified in the uri',
  })
  .input(type({ aquifer_id: type('string') }))
  .output(
    type({
      'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
      'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
