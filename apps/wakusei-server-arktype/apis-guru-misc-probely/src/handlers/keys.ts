import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  APIKeySchema,
  IdSchema,
  KeySchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

export const getKeys = os
  .route({
    method: 'GET',
    path: '/keys/',
    tags: ['API Keys'],
    summary: 'List API keys allowed to operate on account',
    successDescription: 'API Key list',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(KeySchema).array().describe('API key objects'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeys = os
  .route({
    method: 'POST',
    path: '/keys/',
    tags: ['API Keys'],
    summary: 'Create account API key',
    successStatus: 201,
    successDescription: 'API Key object',
  })
  .input(APIKeySchema)
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysId = os
  .route({
    method: 'GET',
    path: '/keys/{id}/',
    tags: ['API Keys'],
    summary: 'Retrieve account API key',
    successDescription: 'API Key object',
  })
  .input(type({ id: IdSchema }))
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysId = os
  .route({
    method: 'DELETE',
    path: '/keys/{id}/',
    tags: ['API Keys'],
    summary: 'Delete account API key',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
