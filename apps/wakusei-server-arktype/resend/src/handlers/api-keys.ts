import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateApiKeyRequestSchema,
  CreateApiKeyResponseSchema,
  DeleteApiKeyResponseSchema,
  ListApiKeysResponseSchema,
  UpdateApiKeyResponseSchema,
} from '../components'

export const getApiKeys = os
  .route({
    method: 'GET',
    path: '/api-keys',
    tags: ['API Keys'],
    summary: 'Retrieve a list of API keys',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListApiKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeys = os
  .route({
    method: 'POST',
    path: '/api-keys',
    tags: ['API Keys'],
    summary: 'Create a new API key',
    successStatus: 201,
  })
  .input(CreateApiKeyRequestSchema)
  .output(CreateApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeysApiKeyId = os
  .route({
    method: 'DELETE',
    path: '/api-keys/{api_key_id}',
    tags: ['API Keys'],
    summary: 'Remove an existing API key',
  })
  .input(type({ api_key_id: type('string') }))
  .output(DeleteApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiKeysApiKeyId = os
  .route({
    method: 'PATCH',
    path: '/api-keys/{api_key_id}',
    tags: ['API Keys'],
    summary: 'Update an existing API key',
  })
  .input(type({ api_key_id: type('string'), name: type('string').describe('The API key name.') }))
  .output(UpdateApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
