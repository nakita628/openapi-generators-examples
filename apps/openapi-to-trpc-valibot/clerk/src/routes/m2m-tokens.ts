import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const m2mTokensRouter = t.router({
  getM2mTokens: t.procedure
    .input(
      v.object({
        subject: v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
        revoked: v.optional(v.nullable(v.boolean()), false),
        expired: v.optional(v.nullable(v.boolean()), false),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 10),
        offset: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0))), 0),
      }),
    )
    .output(
      v.strictObject({
        m2m_tokens: v.array(
          v.strictObject({
            object: v.literal('machine_to_machine_token'),
            id: v.pipe(
              v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
              v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
            ),
            subject: v.pipe(
              v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
              v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            ),
            claims: v.optional(
              v.pipe(
                v.nullable(v.any()),
                v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
              ),
            ),
            scopes: v.pipe(
              v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
              v.metadata({
                examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
              }),
            ),
            revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            revocation_reason: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['Revoked by user'] }),
            ),
            expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            expiration: v.pipe(
              v.nullable(v.number()),
              v.description('The timestamp for when the token will expire, in milliseconds'),
              v.metadata({ examples: [1716883200000] }),
            ),
            last_used_at: v.pipe(
              v.nullable(v.number()),
              v.description('The timestamp for when the token was last used, in milliseconds'),
              v.metadata({ examples: [1716883200000] }),
            ),
            created_at: v.pipe(
              v.number(),
              v.description('The timestamp for when the token was created, in milliseconds'),
              v.metadata({ examples: [1716883200000] }),
            ),
            updated_at: v.pipe(
              v.number(),
              v.description('The timestamp for when the token was last updated, in milliseconds'),
              v.metadata({ examples: [1716883200000] }),
            ),
          }),
        ),
        total_count: v.number(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokens: t.procedure
    .input(
      v.strictObject({
        token_format: v.optional(v.picklist(['opaque', 'jwt']), 'opaque'),
        seconds_until_expiration: v.optional(
          v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
        ),
        claims: v.optional(v.nullable(v.any())),
        min_remaining_ttl_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
            ),
            v.metadata({ examples: [240] }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        object: v.literal('machine_to_machine_token'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
          v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        claims: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
          v.metadata({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          }),
        ),
        token: v.pipe(
          v.string(),
          v.metadata({ examples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token will expire, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token was last used, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was created, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokensM2mTokenIdRevoke: t.procedure
    .input(
      v.object({
        m2m_token_id: v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
        revocation_reason: v.optional(v.nullable(v.string())),
      }),
    )
    .output(
      v.strictObject({
        object: v.literal('machine_to_machine_token'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
          v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        claims: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
          v.metadata({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token will expire, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token was last used, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was created, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokensVerify: t.procedure
    .input(v.strictObject({ token: v.string() }))
    .output(
      v.strictObject({
        object: v.literal('machine_to_machine_token'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
          v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        claims: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
          v.metadata({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token will expire, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token was last used, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was created, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
