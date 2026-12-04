import { os } from '@orpc/server'
import * as z from 'zod'
import { APIKeySchema, APIKeyScopeSchema, ApiResponseSchema } from '../components'

export const getApikeys = os
  .route({
    method: 'GET',
    path: '/apikeys',
    tags: ['API keys'],
    summary: 'Get API keys',
    description:
      'Returns an array with one or more API keys. For security reasons hashed keys are omitted in the response',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['ASC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(APIKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApikeys = os
  .route({
    method: 'POST',
    path: '/apikeys',
    tags: ['API keys'],
    summary: 'Add API key',
    description: 'Adds a new API key',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(APIKeySchema)
  .output(
    z.object({
      mesage: z
        .string()
        .meta({
          examples: [
            'API key created. This is the only time the API key is visible, please save it.',
          ],
        })
        .exactOptional(),
      key: z.string().meta({ description: 'generated API key' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApikeysId = os
  .route({
    method: 'GET',
    path: '/apikeys/{id}',
    tags: ['API keys'],
    summary: 'Find API key by id',
    description:
      'Returns the API key with the given id, if it exists. For security reasons the hashed key is omitted in the response',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApikeysId = os
  .route({
    method: 'PUT',
    path: '/apikeys/{id}',
    tags: ['API keys'],
    summary: 'Update API key',
    description:
      'Updates an existing API key. You cannot update the key itself, the creation date and the last use',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      name: z.string().meta({ description: 'User friendly key name' }).exactOptional(),
      key: z
        .string()
        .meta({
          description:
            'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
        })
        .exactOptional(),
      scope: APIKeyScopeSchema.exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'creation time as unix timestamp in milliseconds' })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last update time as unix timestamp in milliseconds' })
        .exactOptional(),
      last_use_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
        })
        .exactOptional(),
      expires_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'expiration time as unix timestamp in milliseconds' })
        .exactOptional(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      user: z
        .string()
        .meta({
          description:
            'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
        })
        .exactOptional(),
      admin: z
        .string()
        .meta({
          description:
            'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
        })
        .exactOptional(),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApikeysId = os
  .route({
    method: 'DELETE',
    path: '/apikeys/{id}',
    tags: ['API keys'],
    summary: 'Delete API key',
    description: 'Deletes an existing API key',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
