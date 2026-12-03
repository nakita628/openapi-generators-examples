import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiKeyListSchema, ApiKeyResponseSchema, CreateApiKeySchema } from '../components'

export const getApiKeys = os
  .route({
    method: 'GET',
    path: '/api-keys',
    tags: ['api-keys'],
    summary: 'List API keys',
    successDescription: 'API keys retrieved successfully.',
  })
  .output(type(ApiKeyListSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeys = os
  .route({
    method: 'POST',
    path: '/api-keys',
    tags: ['api-keys'],
    summary: 'Create API key',
    successStatus: 201,
    successDescription: 'API key created successfully.',
  })
  .input(CreateApiKeySchema)
  .output(ApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeysCurrent = os
  .route({
    method: 'GET',
    path: '/api-keys/current',
    tags: ['api-keys'],
    summary: "Get current API key's details",
    successDescription: 'API key retrieved successfully.',
  })
  .output(ApiKeyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeysName = os
  .route({
    method: 'GET',
    path: '/api-keys/{name}',
    tags: ['api-keys'],
    summary: 'Get API key',
    successDescription: 'API key retrieved successfully.',
  })
  .input(type({ name: type('string') }))
  .output(ApiKeyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeysName = os
  .route({
    method: 'DELETE',
    path: '/api-keys/{name}',
    tags: ['api-keys'],
    summary: 'Delete API key',
    successStatus: 204,
    successDescription: 'API key deleted successfully.',
  })
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeysUserIdName = os
  .route({
    method: 'DELETE',
    path: '/api-keys/{userId}/{name}',
    tags: ['api-keys'],
    summary: 'Delete API key for user',
    successStatus: 204,
    successDescription: 'API key deleted successfully.',
  })
  .input(type({ userId: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
