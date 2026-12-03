import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ api_key_id: v.string() }))
  .output(DeleteApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiKeysApiKeyId = os
  .route({
    method: 'PATCH',
    path: '/api-keys/{api_key_id}',
    tags: ['API Keys'],
    summary: 'Update an existing API key',
  })
  .input(
    v.object({
      api_key_id: v.string(),
      name: v.pipe(v.string(), v.description('The API key name.')),
    }),
  )
  .output(UpdateApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
