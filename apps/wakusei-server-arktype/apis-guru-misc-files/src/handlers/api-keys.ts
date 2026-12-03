import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiKeyEntitySchema } from '../components'

export const getApiKeys = os
  .route({
    method: 'GET',
    path: '/api_keys',
    tags: ['api_keys'],
    summary: 'List Api Keys',
    description: 'List Api Keys',
    successDescription: 'A list of ApiKeys objects.',
  })
  .input(
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    }),
  )
  .output(type(ApiKeyEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeys = os
  .route({
    method: 'POST',
    path: '/api_keys',
    tags: ['api_keys'],
    summary: 'Create Api Key',
    description: 'Create Api Key',
    successStatus: 201,
    successDescription: 'The ApiKeys object.',
  })
  .output(ApiKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeysId = os
  .route({
    method: 'GET',
    path: '/api_keys/{id}',
    tags: ['api_keys'],
    summary: 'Show Api Key',
    description: 'Show Api Key',
    successDescription: 'The ApiKeys object.',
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
  .output(ApiKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeysId = os
  .route({
    method: 'DELETE',
    path: '/api_keys/{id}',
    tags: ['api_keys'],
    summary: 'Delete Api Key',
    description: 'Delete Api Key',
    successStatus: 204,
    successDescription: 'No body.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiKeysId = os
  .route({
    method: 'PATCH',
    path: '/api_keys/{id}',
    tags: ['api_keys'],
    summary: 'Update Api Key',
    description: 'Update Api Key',
    successDescription: 'The ApiKeys object.',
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
  .output(ApiKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
