import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeyCreateDtoSchema,
  ApiKeyCreateResponseDtoSchema,
  ApiKeyResponseDtoSchema,
  PermissionSchema,
} from '../components'

export const getApiKeys = os
  .route({
    method: 'GET',
    path: '/api-keys',
    tags: ['API keys'],
    summary: 'List all API keys',
    description: 'Retrieve all API keys of the current user.',
  })
  .output(z.array(ApiKeyResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeys = os
  .route({
    method: 'POST',
    path: '/api-keys',
    tags: ['API keys'],
    summary: 'Create an API key',
    description: 'Creates a new API key. It will be limited to the permissions specified.',
    successStatus: 201,
  })
  .input(ApiKeyCreateDtoSchema)
  .output(ApiKeyCreateResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeysMe = os
  .route({
    method: 'GET',
    path: '/api-keys/me',
    tags: ['API keys'],
    summary: 'Retrieve the current API key',
    description: 'Retrieve the API key that is used to access this endpoint.',
  })
  .output(ApiKeyResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeysId = os
  .route({
    method: 'GET',
    path: '/api-keys/{id}',
    tags: ['API keys'],
    summary: 'Retrieve an API key',
    description: 'Retrieve an API key by its ID. The current user must own this API key.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .output(ApiKeyResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiKeysId = os
  .route({
    method: 'PUT',
    path: '/api-keys/{id}',
    tags: ['API keys'],
    summary: 'Update an API key',
    description:
      'Updates the name and permissions of an API key by its ID. The current user must own this API key.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      name: z.string().meta({ description: 'API key name' }).exactOptional(),
      permissions: z
        .array(PermissionSchema)
        .min(1)
        .meta({ description: 'List of permissions' })
        .exactOptional(),
    }),
  )
  .output(ApiKeyResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeysId = os
  .route({
    method: 'DELETE',
    path: '/api-keys/{id}',
    tags: ['API keys'],
    summary: 'Delete an API key',
    description: 'Deletes an API key identified by its ID. The current user must own this API key.',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeysIdRotate = os
  .route({
    method: 'POST',
    path: '/api-keys/{id}/rotate',
    tags: ['API keys'],
    summary: 'Rotate an API key',
    description:
      'Generates a new secret for an API key, immediately invalidating the previous one. The current user must own this API key.',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .output(ApiKeyCreateResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
