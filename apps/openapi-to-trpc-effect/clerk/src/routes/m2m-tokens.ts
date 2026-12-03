import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const m2mTokensRouter = t.router({
  getM2mTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)),
          revoked: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          expired: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            m2m_tokens: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  object: Schema.Literal('machine_to_machine_token'),
                  id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
                    jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
                  }),
                  subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
                    jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                  }),
                  claims: Schema.optionalKey(
                    Schema.NullOr(Schema.Unknown).annotate({
                      jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
                    }),
                  ),
                  scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
                    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                    .annotate({
                      jsonSchemaExamples: [
                        ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                      ],
                    }),
                  revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                  revocation_reason: Schema.NullOr(Schema.String).annotate({
                    jsonSchemaExamples: ['Revoked by user'],
                  }),
                  expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                  expiration: Schema.NullOr(Schema.Number).annotate({
                    description: 'The timestamp for when the token will expire, in milliseconds',
                    jsonSchemaExamples: [1716883200000],
                  }),
                  last_used_at: Schema.NullOr(Schema.Number).annotate({
                    description: 'The timestamp for when the token was last used, in milliseconds',
                    jsonSchemaExamples: [1716883200000],
                  }),
                  created_at: Schema.Number.annotate({
                    description: 'The timestamp for when the token was created, in milliseconds',
                    jsonSchemaExamples: [1716883200000],
                  }),
                  updated_at: Schema.Number.annotate({
                    description:
                      'The timestamp for when the token was last updated, in milliseconds',
                    jsonSchemaExamples: [1716883200000],
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'object',
                      'id',
                      'subject',
                      'claims',
                      'scopes',
                      'revoked',
                      'revocation_reason',
                      'expired',
                      'expiration',
                      'last_used_at',
                      'created_at',
                      'updated_at',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            total_count: Schema.Number,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['m2m_tokens', 'total_count'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            token_format: Schema.Literals(['opaque', 'jwt']).pipe(
              Schema.withDecodingDefault(Effect.succeed('opaque')),
            ),
            seconds_until_expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
            claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            min_remaining_ttl_seconds: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
                jsonSchemaExamples: [240],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'token_format',
                'seconds_until_expiration',
                'claims',
                'min_remaining_ttl_seconds',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('machine_to_machine_token'),
            id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
            }),
            subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
              jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            claims: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
              }),
            ),
            scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
              .pipe(Schema.withDecodingDefault(Effect.succeed([])))
              .annotate({
                jsonSchemaExamples: [
                  ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                ],
              }),
            token: Schema.String.annotate({
              jsonSchemaExamples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
            }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the token will expire, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
            last_used_at: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the token was last used, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was created, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was last updated, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'subject',
                'claims',
                'scopes',
                'token',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'last_used_at',
                'created_at',
                'updated_at',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokensM2mTokenIdRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          m2m_token_id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)),
          revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('machine_to_machine_token'),
            id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
            }),
            subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
              jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            claims: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
              }),
            ),
            scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
              .pipe(Schema.withDecodingDefault(Effect.succeed([])))
              .annotate({
                jsonSchemaExamples: [
                  ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                ],
              }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the token will expire, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
            last_used_at: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the token was last used, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was created, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was last updated, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'subject',
                'claims',
                'scopes',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'last_used_at',
                'created_at',
                'updated_at',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokensVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ token: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('machine_to_machine_token'),
            id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
            }),
            subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
              jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            claims: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
              }),
            ),
            scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
              .pipe(Schema.withDecodingDefault(Effect.succeed([])))
              .annotate({
                jsonSchemaExamples: [
                  ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                ],
              }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the token will expire, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
            last_used_at: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the token was last used, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was created, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was last updated, in milliseconds',
              jsonSchemaExamples: [1716883200000],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'subject',
                'claims',
                'scopes',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'last_used_at',
                'created_at',
                'updated_at',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
