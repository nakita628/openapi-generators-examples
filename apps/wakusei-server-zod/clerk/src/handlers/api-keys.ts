import { os } from '@orpc/server'
import * as z from 'zod'

export const getApiKeys = os
  .route({
    method: 'GET',
    path: '/api_keys',
    tags: ['API Keys'],
    summary: 'Get API Keys',
    successDescription: '200 OK',
  })
  .input(
    z.object({
      type: z.string().min(3).default('api_key').exactOptional(),
      subject: z.string().regex(/^(user|org|mch|scim)_\w{27}$/),
      include_invalid: z.enum(['true', 'false']).default('false').exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number().min(0),
            )
            .nullable()
            .default(0),
        )
        .exactOptional(),
      query: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(
        z.strictObject({
          object: z.literal('api_key'),
          id: z
            .string()
            .regex(/^ak_[0-9A-Fa-f]{32}$/)
            .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
          type: z
            .string()
            .min(3)
            .meta({ examples: ['api_key'] }),
          subject: z
            .string()
            .regex(/^(user|org|mch)_\w{27}$/)
            .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
          description: z
            .string()
            .max(255)
            .nullable()
            .meta({ examples: ['This is my API Key'] })
            .exactOptional(),
          claims: z
            .any()
            .nullable()
            .meta({ examples: [{ foo: 'bar' }] }),
          scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
          revoked: z.boolean().meta({ examples: [false] }),
          revocation_reason: z
            .string()
            .nullable()
            .meta({ examples: ['Revoked by user'] }),
          expired: z.boolean().meta({ examples: [false] }),
          expiration: z
            .number()
            .nullable()
            .meta({
              description: 'The timestamp for when the API key will expire, in milliseconds',
              examples: [1716883200],
            }),
          created_by: z
            .string()
            .regex(/^user_\w{27}$/)
            .nullable()
            .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          last_used_at: z
            .number()
            .nullable()
            .meta({
              description: 'The timestamp for when the API key was last used, in milliseconds',
              examples: [1716883200],
            }),
          created_at: z
            .number()
            .meta({
              description: 'The timestamp for when the API key was created, in milliseconds',
              examples: [1716883200],
            }),
          updated_at: z
            .number()
            .meta({
              description: 'The timestamp for when the API key was last updated, in milliseconds',
              examples: [1716883200],
            }),
        }),
      ),
      total_count: z.number(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeys = os
  .route({
    method: 'POST',
    path: '/api_keys',
    tags: ['API Keys'],
    summary: 'Create an API Key',
    successDescription: '200 OK',
  })
  .input(
    z.strictObject({
      type: z.string().min(3).max(25).default('api_key').exactOptional(),
      name: z
        .string()
        .regex(/^(\S(.*\S)?)?$/)
        .min(3),
      description: z.string().max(255).nullable().exactOptional(),
      subject: z.string().regex(/^(user|org|mch|scim)_\w{27}$/),
      claims: z.any().nullable().exactOptional(),
      scopes: z.array(z.string()).default([]).exactOptional(),
      created_by: z
        .string()
        .regex(/^user_\w{27}$/)
        .nullable()
        .exactOptional(),
      seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      object: z.literal('api_key'),
      id: z
        .string()
        .regex(/^ak_[0-9A-Fa-f]{32}$/)
        .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      type: z
        .string()
        .min(3)
        .meta({ examples: ['api_key'] }),
      subject: z
        .string()
        .regex(/^(user|org|mch)_\w{27}$/)
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
      description: z
        .string()
        .max(255)
        .nullable()
        .meta({ examples: ['This is my API Key'] })
        .exactOptional(),
      claims: z
        .any()
        .nullable()
        .meta({ examples: [{ foo: 'bar' }] }),
      scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
      secret: z.string().meta({ examples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
      revoked: z.boolean().meta({ examples: [false] }),
      revocation_reason: z
        .string()
        .nullable()
        .meta({ examples: ['Revoked by user'] }),
      expired: z.boolean().meta({ examples: [false] }),
      expiration: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          examples: [1716883200],
        }),
      created_by: z
        .string()
        .regex(/^user_\w{27}$/)
        .nullable()
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      last_used_at: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          examples: [1716883200],
        }),
      created_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was created, in milliseconds',
          examples: [1716883200],
        }),
      updated_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          examples: [1716883200],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeysApiKeyID = os
  .route({
    method: 'GET',
    path: '/api_keys/{apiKeyID}',
    tags: ['API Keys'],
    summary: 'Get an API Key by ID',
    successDescription: '200 OK',
  })
  .input(z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
  .output(
    z.strictObject({
      object: z.literal('api_key'),
      id: z
        .string()
        .regex(/^ak_[0-9A-Fa-f]{32}$/)
        .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      type: z
        .string()
        .min(3)
        .meta({ examples: ['api_key'] }),
      subject: z
        .string()
        .regex(/^(user|org|mch)_\w{27}$/)
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
      description: z
        .string()
        .max(255)
        .nullable()
        .meta({ examples: ['This is my API Key'] })
        .exactOptional(),
      claims: z
        .any()
        .nullable()
        .meta({ examples: [{ foo: 'bar' }] }),
      scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
      revoked: z.boolean().meta({ examples: [false] }),
      revocation_reason: z
        .string()
        .nullable()
        .meta({ examples: ['Revoked by user'] }),
      expired: z.boolean().meta({ examples: [false] }),
      expiration: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          examples: [1716883200],
        }),
      created_by: z
        .string()
        .regex(/^user_\w{27}$/)
        .nullable()
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      last_used_at: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          examples: [1716883200],
        }),
      created_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was created, in milliseconds',
          examples: [1716883200],
        }),
      updated_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          examples: [1716883200],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeysApiKeyID = os
  .route({
    method: 'DELETE',
    path: '/api_keys/{apiKeyID}',
    tags: ['API Keys'],
    summary: 'Delete an API Key',
    successDescription: '200 OK',
  })
  .input(z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
  .output(
    z.object({
      id: z.string().meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      object: z.literal('api_key'),
      deleted: z.literal(true),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiKeysApiKeyID = os
  .route({
    method: 'PATCH',
    path: '/api_keys/{apiKeyID}',
    tags: ['API Keys'],
    summary: 'Update an API Key',
    successDescription: '200 OK',
  })
  .input(
    z.object({
      apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/),
      claims: z.any().nullable().exactOptional(),
      scopes: z.array(z.string()).exactOptional(),
      description: z.string().max(255).nullable().exactOptional(),
      subject: z
        .string()
        .regex(/^(user|org|mch|scim)_\w{27}$/)
        .exactOptional(),
      seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      object: z.literal('api_key'),
      id: z
        .string()
        .regex(/^ak_[0-9A-Fa-f]{32}$/)
        .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      type: z
        .string()
        .min(3)
        .meta({ examples: ['api_key'] }),
      subject: z
        .string()
        .regex(/^(user|org|mch)_\w{27}$/)
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
      description: z
        .string()
        .max(255)
        .nullable()
        .meta({ examples: ['This is my API Key'] })
        .exactOptional(),
      claims: z
        .any()
        .nullable()
        .meta({ examples: [{ foo: 'bar' }] }),
      scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
      revoked: z.boolean().meta({ examples: [false] }),
      revocation_reason: z
        .string()
        .nullable()
        .meta({ examples: ['Revoked by user'] }),
      expired: z.boolean().meta({ examples: [false] }),
      expiration: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          examples: [1716883200],
        }),
      created_by: z
        .string()
        .regex(/^user_\w{27}$/)
        .nullable()
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      last_used_at: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          examples: [1716883200],
        }),
      created_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was created, in milliseconds',
          examples: [1716883200],
        }),
      updated_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          examples: [1716883200],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeysApiKeyIDSecret = os
  .route({
    method: 'GET',
    path: '/api_keys/{apiKeyID}/secret',
    tags: ['API Keys'],
    summary: 'Get an API Key Secret',
    successDescription: '200 OK',
  })
  .input(z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
  .output(z.object({ secret: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeysApiKeyIDRevoke = os
  .route({
    method: 'POST',
    path: '/api_keys/{apiKeyID}/revoke',
    tags: ['API Keys'],
    summary: 'Revoke an API Key',
    successDescription: '200 OK',
  })
  .input(
    z.object({
      apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/),
      revocation_reason: z.string().nullable().exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      object: z.literal('api_key'),
      id: z
        .string()
        .regex(/^ak_[0-9A-Fa-f]{32}$/)
        .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      type: z
        .string()
        .min(3)
        .meta({ examples: ['api_key'] }),
      subject: z
        .string()
        .regex(/^(user|org|mch)_\w{27}$/)
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
      description: z
        .string()
        .max(255)
        .nullable()
        .meta({ examples: ['This is my API Key'] })
        .exactOptional(),
      claims: z
        .any()
        .nullable()
        .meta({ examples: [{ foo: 'bar' }] }),
      scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
      revoked: z.boolean().meta({ examples: [false] }),
      revocation_reason: z
        .string()
        .nullable()
        .meta({ examples: ['Revoked by user'] }),
      expired: z.boolean().meta({ examples: [false] }),
      expiration: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          examples: [1716883200],
        }),
      created_by: z
        .string()
        .regex(/^user_\w{27}$/)
        .nullable()
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      last_used_at: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          examples: [1716883200],
        }),
      created_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was created, in milliseconds',
          examples: [1716883200],
        }),
      updated_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          examples: [1716883200],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeysVerify = os
  .route({
    method: 'POST',
    path: '/api_keys/verify',
    tags: ['API Keys'],
    summary: 'Verify an API Key',
    successDescription: '200 OK',
  })
  .input(z.strictObject({ secret: z.string() }))
  .output(
    z.strictObject({
      object: z.literal('api_key'),
      id: z
        .string()
        .regex(/^ak_[0-9A-Fa-f]{32}$/)
        .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      type: z
        .string()
        .min(3)
        .meta({ examples: ['api_key'] }),
      subject: z
        .string()
        .regex(/^(user|org|mch)_\w{27}$/)
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
      description: z
        .string()
        .max(255)
        .nullable()
        .meta({ examples: ['This is my API Key'] })
        .exactOptional(),
      claims: z
        .any()
        .nullable()
        .meta({ examples: [{ foo: 'bar' }] }),
      scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
      revoked: z.boolean().meta({ examples: [false] }),
      revocation_reason: z
        .string()
        .nullable()
        .meta({ examples: ['Revoked by user'] }),
      expired: z.boolean().meta({ examples: [false] }),
      expiration: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key will expire, in milliseconds',
          examples: [1716883200],
        }),
      created_by: z
        .string()
        .regex(/^user_\w{27}$/)
        .nullable()
        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      last_used_at: z
        .number()
        .nullable()
        .meta({
          description: 'The timestamp for when the API key was last used, in milliseconds',
          examples: [1716883200],
        }),
      created_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was created, in milliseconds',
          examples: [1716883200],
        }),
      updated_at: z
        .number()
        .meta({
          description: 'The timestamp for when the API key was last updated, in milliseconds',
          examples: [1716883200],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
