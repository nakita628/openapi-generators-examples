import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
  .input(z.object({ api_key_id: z.string() }))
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
    z.object({
      api_key_id: z.string(),
      name: z.string().meta({ description: 'The API key name.' }),
    }),
  )
  .output(UpdateApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
