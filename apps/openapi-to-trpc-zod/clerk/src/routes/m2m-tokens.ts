import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const m2mTokensRouter = t.router({
  getM2mTokens: t.procedure
    .input(
      z.object({
        subject: z.string().regex(/^mch_\w{27}$/),
        revoked: z.boolean().nullable().default(false).exactOptional(),
        expired: z.boolean().nullable().default(false).exactOptional(),
        limit: z.number().min(1).max(100).default(10).exactOptional(),
        offset: z.number().min(0).nullable().default(0).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        m2m_tokens: z.array(
          z.strictObject({
            object: z.literal('machine_to_machine_token'),
            id: z
              .string()
              .regex(/^mt_[0-9A-Fa-f]{32}$/)
              .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
            subject: z
              .string()
              .regex(/^mch_\w{27}$/)
              .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            claims: z
              .any()
              .nullable()
              .meta({ examples: [{ important_metadata: 'Some useful data' }] })
              .exactOptional(),
            scopes: z
              .array(z.string().regex(/^mch_\w{27}$/))
              .default([])
              .meta({
                examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
              })
              .exactOptional(),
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
                description: 'The timestamp for when the token will expire, in milliseconds',
                examples: [1716883200000],
              }),
            last_used_at: z
              .number()
              .nullable()
              .meta({
                description: 'The timestamp for when the token was last used, in milliseconds',
                examples: [1716883200000],
              }),
            created_at: z
              .number()
              .meta({
                description: 'The timestamp for when the token was created, in milliseconds',
                examples: [1716883200000],
              }),
            updated_at: z
              .number()
              .meta({
                description: 'The timestamp for when the token was last updated, in milliseconds',
                examples: [1716883200000],
              }),
          }),
        ),
        total_count: z.number(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokens: t.procedure
    .input(
      z.strictObject({
        token_format: z.enum(['opaque', 'jwt']).default('opaque').exactOptional(),
        seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
        claims: z.any().nullable().exactOptional(),
        min_remaining_ttl_seconds: z
          .int()
          .min(0)
          .meta({
            description:
              "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
            examples: [240],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        object: z.literal('machine_to_machine_token'),
        id: z
          .string()
          .regex(/^mt_[0-9A-Fa-f]{32}$/)
          .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        subject: z
          .string()
          .regex(/^mch_\w{27}$/)
          .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        claims: z
          .any()
          .nullable()
          .meta({ examples: [{ important_metadata: 'Some useful data' }] })
          .exactOptional(),
        scopes: z
          .array(z.string().regex(/^mch_\w{27}$/))
          .default([])
          .meta({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          })
          .exactOptional(),
        token: z.string().meta({ examples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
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
            description: 'The timestamp for when the token will expire, in milliseconds',
            examples: [1716883200000],
          }),
        last_used_at: z
          .number()
          .nullable()
          .meta({
            description: 'The timestamp for when the token was last used, in milliseconds',
            examples: [1716883200000],
          }),
        created_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was created, in milliseconds',
            examples: [1716883200000],
          }),
        updated_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was last updated, in milliseconds',
            examples: [1716883200000],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokensM2mTokenIdRevoke: t.procedure
    .input(
      z.object({
        m2m_token_id: z.string().regex(/^mt_[0-9A-Fa-f]{32}$/),
        revocation_reason: z.string().nullable().exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        object: z.literal('machine_to_machine_token'),
        id: z
          .string()
          .regex(/^mt_[0-9A-Fa-f]{32}$/)
          .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        subject: z
          .string()
          .regex(/^mch_\w{27}$/)
          .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        claims: z
          .any()
          .nullable()
          .meta({ examples: [{ important_metadata: 'Some useful data' }] })
          .exactOptional(),
        scopes: z
          .array(z.string().regex(/^mch_\w{27}$/))
          .default([])
          .meta({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          })
          .exactOptional(),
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
            description: 'The timestamp for when the token will expire, in milliseconds',
            examples: [1716883200000],
          }),
        last_used_at: z
          .number()
          .nullable()
          .meta({
            description: 'The timestamp for when the token was last used, in milliseconds',
            examples: [1716883200000],
          }),
        created_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was created, in milliseconds',
            examples: [1716883200000],
          }),
        updated_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was last updated, in milliseconds',
            examples: [1716883200000],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokensVerify: t.procedure
    .input(z.strictObject({ token: z.string() }))
    .output(
      z.strictObject({
        object: z.literal('machine_to_machine_token'),
        id: z
          .string()
          .regex(/^mt_[0-9A-Fa-f]{32}$/)
          .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        subject: z
          .string()
          .regex(/^mch_\w{27}$/)
          .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        claims: z
          .any()
          .nullable()
          .meta({ examples: [{ important_metadata: 'Some useful data' }] })
          .exactOptional(),
        scopes: z
          .array(z.string().regex(/^mch_\w{27}$/))
          .default([])
          .meta({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          })
          .exactOptional(),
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
            description: 'The timestamp for when the token will expire, in milliseconds',
            examples: [1716883200000],
          }),
        last_used_at: z
          .number()
          .nullable()
          .meta({
            description: 'The timestamp for when the token was last used, in milliseconds',
            examples: [1716883200000],
          }),
        created_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was created, in milliseconds',
            examples: [1716883200000],
          }),
        updated_at: z
          .number()
          .meta({
            description: 'The timestamp for when the token was last updated, in milliseconds',
            examples: [1716883200000],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
