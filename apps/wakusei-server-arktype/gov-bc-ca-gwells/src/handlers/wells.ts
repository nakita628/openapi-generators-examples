import { os } from '@orpc/server'
import { type } from 'arktype'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

export const getWells = os
  .route({
    method: 'GET',
    path: '/wells/',
    tags: ['wells'],
    description: 'returns a list of wells',
  })
  .input(
    type({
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
      results: type(WellListSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellsTags = os
  .route({
    method: 'GET',
    path: '/wells/tags/',
    tags: ['wells'],
    description: 'seach for wells by tag or owner',
  })
  .input(type({ 'search?': type('string'), 'ordering?': type('string') }))
  .output(type(WellTagSearchSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellsTagFiles = os
  .route({
    method: 'GET',
    path: '/wells/{tag}/files',
    tags: ['wells'],
    description: 'list files found for the well identified in the uri',
  })
  .input(type({ tag: type('string') }))
  .output(
    type({
      'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
      'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellsWellTagNumber = os
  .route({
    method: 'GET',
    path: '/wells/{well_tag_number}',
    tags: ['wells'],
    description: 'Return well detail.\nThis view is open to all, and has no permissions.',
  })
  .input(
    type({
      well_tag_number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WellDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
