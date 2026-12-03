import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(
      z.object({
        type: z.string().min(3).default('api_key').exactOptional(),
        subject: z.string().regex(/^(user|org|mch|scim)_\w{27}$/),
        include_invalid: z.enum(['true', 'false']).default('false').exactOptional(),
        limit: z.number().min(1).max(100).default(10).exactOptional(),
        offset: z.number().min(0).nullable().default(0).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyID: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyID: t.procedure
    .input(z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
    .output(
      z.object({
        id: z.string().meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
        object: z.literal('api_key'),
        deleted: z.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeysApiKeyID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyIDSecret: t.procedure
    .input(z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
    .output(z.object({ secret: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeysApiKeyIDRevoke: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeysVerify: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
