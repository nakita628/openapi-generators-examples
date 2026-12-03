import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('api_key'))),
          subject: Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
          include_invalid: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                object: Schema.Literal('api_key'),
                id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
                  jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                }),
                type: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 3, {
                    expected: 'a string of at least 3 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['api_key'] }),
                subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
                  jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                }),
                name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
                description: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
                ),
                claims: Schema.NullOr(Schema.Unknown).annotate({
                  jsonSchemaExamples: [{ foo: 'bar' }],
                }),
                scopes: Schema.Array(Schema.String).annotate({
                  jsonSchemaExamples: [['read', 'write']],
                }),
                revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                revocation_reason: Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['Revoked by user'],
                }),
                expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                expiration: Schema.NullOr(Schema.Number).annotate({
                  description: 'The timestamp for when the API key will expire, in milliseconds',
                  jsonSchemaExamples: [1716883200],
                }),
                created_by: Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
                ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                last_used_at: Schema.NullOr(Schema.Number).annotate({
                  description: 'The timestamp for when the API key was last used, in milliseconds',
                  jsonSchemaExamples: [1716883200],
                }),
                created_at: Schema.Number.annotate({
                  description: 'The timestamp for when the API key was created, in milliseconds',
                  jsonSchemaExamples: [1716883200],
                }),
                updated_at: Schema.Number.annotate({
                  description:
                    'The timestamp for when the API key was last updated, in milliseconds',
                  jsonSchemaExamples: [1716883200],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'object',
                    'id',
                    'type',
                    'subject',
                    'name',
                    'description',
                    'claims',
                    'scopes',
                    'revoked',
                    'revocation_reason',
                    'expired',
                    'expiration',
                    'created_by',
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ).pipe(Schema.withDecodingDefault(Effect.succeed('api_key'))),
            name: Schema.String.check(
              Schema.isPattern(/^(\S(.*\S)?)?$/),
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ),
            ),
            subject: Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
            claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            scopes: Schema.Array(Schema.String).pipe(
              Schema.withDecodingDefault(Effect.succeed([])),
            ),
            created_by: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isPattern(/^user_\w{27}$/))),
            ),
            seconds_until_expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'type',
                'name',
                'description',
                'subject',
                'claims',
                'scopes',
                'created_by',
                'seconds_until_expiration',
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
            object: Schema.Literal('api_key'),
            id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
            }),
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['api_key'] }),
            subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
              jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
            ),
            claims: Schema.NullOr(Schema.Unknown).annotate({
              jsonSchemaExamples: [{ foo: 'bar' }],
            }),
            scopes: Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['read', 'write']],
            }),
            secret: Schema.String.annotate({
              jsonSchemaExamples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
            }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key will expire, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_by: Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
            ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            last_used_at: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key was last used, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was created, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was last updated, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'type',
                'subject',
                'name',
                'description',
                'claims',
                'scopes',
                'secret',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'created_by',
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
  getApiKeysApiKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('api_key'),
            id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
            }),
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['api_key'] }),
            subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
              jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
            ),
            claims: Schema.NullOr(Schema.Unknown).annotate({
              jsonSchemaExamples: [{ foo: 'bar' }],
            }),
            scopes: Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['read', 'write']],
            }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key will expire, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_by: Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
            ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            last_used_at: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key was last used, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was created, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was last updated, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'type',
                'subject',
                'name',
                'description',
                'claims',
                'scopes',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'created_by',
                'last_used_at',
                'created_at',
                'updated_at',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
          }),
          object: Schema.Literal('api_key'),
          deleted: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeysApiKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
          claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
          ),
          seconds_until_expiration: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(2147483647)),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('api_key'),
            id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
            }),
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['api_key'] }),
            subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
              jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
            ),
            claims: Schema.NullOr(Schema.Unknown).annotate({
              jsonSchemaExamples: [{ foo: 'bar' }],
            }),
            scopes: Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['read', 'write']],
            }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key will expire, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_by: Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
            ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            last_used_at: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key was last used, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was created, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was last updated, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'type',
                'subject',
                'name',
                'description',
                'claims',
                'scopes',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'created_by',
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
  getApiKeysApiKeyIDSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeysApiKeyIDRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
          revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('api_key'),
            id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
            }),
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['api_key'] }),
            subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
              jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
            ),
            claims: Schema.NullOr(Schema.Unknown).annotate({
              jsonSchemaExamples: [{ foo: 'bar' }],
            }),
            scopes: Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['read', 'write']],
            }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key will expire, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_by: Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
            ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            last_used_at: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key was last used, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was created, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was last updated, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'type',
                'subject',
                'name',
                'description',
                'claims',
                'scopes',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'created_by',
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
  postApiKeysVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ secret: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['secret'].includes(key))),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('api_key'),
            id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
            }),
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['api_key'] }),
            subject: Schema.String.check(Schema.isPattern(/^(user|org|mch)_\w{27}$/)).annotate({
              jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
            ),
            claims: Schema.NullOr(Schema.Unknown).annotate({
              jsonSchemaExamples: [{ foo: 'bar' }],
            }),
            scopes: Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['read', 'write']],
            }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key will expire, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_by: Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
            ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            last_used_at: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the API key was last used, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was created, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the API key was last updated, in milliseconds',
              jsonSchemaExamples: [1716883200],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'type',
                'subject',
                'name',
                'description',
                'claims',
                'scopes',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'created_by',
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
