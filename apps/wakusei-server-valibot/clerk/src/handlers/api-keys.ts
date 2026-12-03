import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiKeys = os
  .route({
    method: 'GET',
    path: '/api_keys',
    tags: ['API Keys'],
    summary: 'Get API Keys',
    successDescription: '200 OK',
  })
  .input(
    v.object({
      type: v.optional(v.optional(v.pipe(v.string(), v.minCodePoints(3)), 'api_key')),
      subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
      include_invalid: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                ),
              ),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      query: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      data: v.array(
        v.strictObject({
          object: v.literal('api_key'),
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
            v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
          ),
          type: v.pipe(
            v.pipe(v.string(), v.minCodePoints(3)),
            v.metadata({ examples: ['api_key'] }),
          ),
          subject: v.pipe(
            v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
            v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
          description: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
              v.metadata({ examples: ['This is my API Key'] }),
            ),
          ),
          claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
          scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
          revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          revocation_reason: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Revoked by user'] }),
          ),
          expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          expiration: v.pipe(
            v.nullable(v.number()),
            v.description('The timestamp for when the API key will expire, in milliseconds'),
            v.metadata({ examples: [1716883200] }),
          ),
          created_by: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
            v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          ),
          last_used_at: v.pipe(
            v.nullable(v.number()),
            v.description('The timestamp for when the API key was last used, in milliseconds'),
            v.metadata({ examples: [1716883200] }),
          ),
          created_at: v.pipe(
            v.number(),
            v.description('The timestamp for when the API key was created, in milliseconds'),
            v.metadata({ examples: [1716883200] }),
          ),
          updated_at: v.pipe(
            v.number(),
            v.description('The timestamp for when the API key was last updated, in milliseconds'),
            v.metadata({ examples: [1716883200] }),
          ),
        }),
      ),
      total_count: v.number(),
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
    v.strictObject({
      type: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(25)), 'api_key'),
      name: v.pipe(v.string(), v.regex(/^(\S(.*\S)?)?$/), v.minCodePoints(3)),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
      subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
      claims: v.optional(v.nullable(v.any())),
      scopes: v.optional(v.array(v.string()), []),
      created_by: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/)))),
      seconds_until_expiration: v.optional(
        v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
      ),
    }),
  )
  .output(
    v.strictObject({
      object: v.literal('api_key'),
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
        v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      ),
      type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
      subject: v.pipe(
        v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.metadata({ examples: ['This is my API Key'] }),
        ),
      ),
      claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
      scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
      secret: v.pipe(v.string(), v.metadata({ examples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] })),
      revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      revocation_reason: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Revoked by user'] }),
      ),
      expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      expiration: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key will expire, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_by: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      last_used_at: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key was last used, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was created, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      updated_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was last updated, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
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
  .input(v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }))
  .output(
    v.strictObject({
      object: v.literal('api_key'),
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
        v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      ),
      type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
      subject: v.pipe(
        v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.metadata({ examples: ['This is my API Key'] }),
        ),
      ),
      claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
      scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
      revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      revocation_reason: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Revoked by user'] }),
      ),
      expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      expiration: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key will expire, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_by: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      last_used_at: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key was last used, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was created, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      updated_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was last updated, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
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
  .input(v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }))
  .output(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] })),
      object: v.literal('api_key'),
      deleted: v.literal(true),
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
    v.object({
      apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
      claims: v.optional(v.nullable(v.any())),
      scopes: v.optional(v.array(v.string())),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
      subject: v.optional(v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/))),
      seconds_until_expiration: v.optional(
        v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
      ),
    }),
  )
  .output(
    v.strictObject({
      object: v.literal('api_key'),
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
        v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      ),
      type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
      subject: v.pipe(
        v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.metadata({ examples: ['This is my API Key'] }),
        ),
      ),
      claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
      scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
      revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      revocation_reason: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Revoked by user'] }),
      ),
      expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      expiration: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key will expire, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_by: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      last_used_at: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key was last used, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was created, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      updated_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was last updated, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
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
  .input(v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }))
  .output(v.object({ secret: v.string() }))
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
    v.object({
      apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
      revocation_reason: v.optional(v.nullable(v.string())),
    }),
  )
  .output(
    v.strictObject({
      object: v.literal('api_key'),
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
        v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      ),
      type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
      subject: v.pipe(
        v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.metadata({ examples: ['This is my API Key'] }),
        ),
      ),
      claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
      scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
      revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      revocation_reason: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Revoked by user'] }),
      ),
      expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      expiration: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key will expire, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_by: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      last_used_at: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key was last used, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was created, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      updated_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was last updated, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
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
  .input(v.strictObject({ secret: v.string() }))
  .output(
    v.strictObject({
      object: v.literal('api_key'),
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
        v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
      ),
      type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
      subject: v.pipe(
        v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.metadata({ examples: ['This is my API Key'] }),
        ),
      ),
      claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
      scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
      revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      revocation_reason: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Revoked by user'] }),
      ),
      expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      expiration: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key will expire, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_by: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
      ),
      last_used_at: v.pipe(
        v.nullable(v.number()),
        v.description('The timestamp for when the API key was last used, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      created_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was created, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
      updated_at: v.pipe(
        v.number(),
        v.description('The timestamp for when the API key was last updated, in milliseconds'),
        v.metadata({ examples: [1716883200] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
