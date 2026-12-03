import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(
      v.object({
        type: v.optional(v.pipe(v.string(), v.minCodePoints(3)), 'api_key'),
        subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
        include_invalid: v.optional(v.picklist(['true', 'false']), 'false'),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 10),
        offset: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0))), 0),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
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
        secret: v.pipe(
          v.string(),
          v.metadata({ examples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyID: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyID: t.procedure
    .input(v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }))
    .output(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] })),
        object: v.literal('api_key'),
        deleted: v.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeysApiKeyID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyIDSecret: t.procedure
    .input(v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }))
    .output(v.object({ secret: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeysApiKeyIDRevoke: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeysVerify: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
