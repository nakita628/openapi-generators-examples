import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          authType: Schema.optionalKey(Schema.Literals(['basic', 'token', 'noAuth'])),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(500n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of feeds',
            jsonSchemaExamples: [18],
          }),
          feeds: Schema.Array(
            Schema.Struct({
              id: Schema.String.check(Schema.isUUID(4)).annotate({
                description: 'Unique identifier of the feed',
                jsonSchemaExamples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
              }),
              name: Schema.String.annotate({
                description: 'Name of the feed',
                jsonSchemaExamples: ['Product Catalog Feed'],
              }),
              url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'URL of the external data source',
                jsonSchemaExamples: ['https://api.example.com/products'],
              }),
              authType: Schema.Literals(['basic', 'token', 'noAuth']).annotate({
                description: 'Authentication type for accessing the feed',
                jsonSchemaExamples: ['token'],
              }),
              username: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                  jsonSchemaExamples: ['apiuser'],
                }),
              ),
              password: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                  jsonSchemaExamples: ['apipass'],
                }),
              ),
              token: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
                  jsonSchemaExamples: ['abc123token456'],
                }),
              ),
              maxRetries: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(5),
              ).annotate({
                description: 'Maximum number of retry attempts for failed requests',
                jsonSchemaExamples: [3],
              }),
              cache: Schema.Boolean.annotate({
                description: 'Whether to cache the feed response',
                jsonSchemaExamples: [true],
              }),
              headers: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.String.annotate({
                        description: 'Header name',
                        jsonSchemaExamples: ['Authorization'],
                      }),
                      value: Schema.String.annotate({
                        description: 'Header value',
                        jsonSchemaExamples: ['Bearer xyz789'],
                      }),
                    }),
                  ),
                ).annotate({ description: 'Custom HTTP headers for the feed request' }),
              ),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Feed creation timestamp',
                jsonSchemaExamples: ['2025-09-18T13:29:27.208Z'],
              }),
              modifiedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Feed last modification timestamp',
                jsonSchemaExamples: ['2025-09-18T13:29:27.208Z'],
              }),
            }),
          ).annotate({ description: 'List of external feeds' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the feed',
            jsonSchemaExamples: ['Product Catalog Feed'],
          }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of the external data source',
            jsonSchemaExamples: ['https://api.example.com/products'],
          }),
          authType: Schema.Literals(['basic', 'token', 'noAuth'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('noAuth')))
            .annotate({
              description: 'Authentication type for accessing the feed',
              jsonSchemaExamples: ['token'],
            }),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: "Username for basic authentication (required if authType is 'basic')",
              jsonSchemaExamples: ['api_user'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: "Password for basic authentication (required if authType is 'basic')",
              jsonSchemaExamples: ['secure_pass123'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: "Token for token-based authentication (required if authType is 'token')",
              jsonSchemaExamples: ['token_abc123'],
            }),
          ),
          maxRetries: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
            .annotate({
              description: 'Maximum number of retry attempts for failed requests',
              jsonSchemaExamples: [3],
            }),
          cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether to cache the feed response',
            jsonSchemaExamples: [true],
          }),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'Header name',
                  jsonSchemaExamples: ['Authorization'],
                }),
                value: Schema.String.annotate({
                  description: 'Header value',
                  jsonSchemaExamples: ['Bearer xyz789'],
                }),
              }),
            ).annotate({ description: 'Custom HTTP headers for the feed request' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID(4)).annotate({
            description: 'UUID of the created feed',
            jsonSchemaExamples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID(4)) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID(4)).annotate({
            description: 'Unique identifier of the feed',
            jsonSchemaExamples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
          }),
          name: Schema.String.annotate({
            description: 'Name of the feed',
            jsonSchemaExamples: ['Product Catalog Feed'],
          }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of the external data source',
            jsonSchemaExamples: ['https://api.example.com/products'],
          }),
          authType: Schema.Literals(['basic', 'token', 'noAuth']).annotate({
            description: 'Authentication type for accessing the feed',
            jsonSchemaExamples: ['token'],
          }),
          username: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
              jsonSchemaExamples: ['api_user'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
              jsonSchemaExamples: ['secure_pass123'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
              jsonSchemaExamples: ['token_abc123'],
            }),
          ),
          headers: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  name: Schema.String.annotate({
                    description: 'Header name',
                    jsonSchemaExamples: ['Authorization'],
                  }),
                  value: Schema.String.annotate({
                    description: 'Header value',
                    jsonSchemaExamples: ['Bearer xyz789'],
                  }),
                }),
              ),
            ).annotate({ description: 'Custom HTTP headers for the feed request' }),
          ),
          maxRetries: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          ).annotate({
            description: 'Maximum number of retry attempts for failed requests',
            jsonSchemaExamples: [3],
          }),
          cache: Schema.Boolean.annotate({
            description: 'Whether to cache the feed response',
            jsonSchemaExamples: [true],
          }),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Feed creation timestamp',
            jsonSchemaExamples: ['2025-09-18T13:29:27.208Z'],
          }),
          modifiedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Feed last modification timestamp',
            jsonSchemaExamples: ['2025-09-18T13:29:27.208Z'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedsUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID(4)),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the feed',
              jsonSchemaExamples: ['Updated Product Catalog'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL of the external data source',
              jsonSchemaExamples: ['https://api.newstore.com/products/v2'],
            }),
          ),
          authType: Schema.optionalKey(
            Schema.Literals(['basic', 'token', 'noAuth']).annotate({
              description: 'Authentication type for accessing the feed',
              jsonSchemaExamples: ['token'],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username for basic authentication',
              jsonSchemaExamples: ['apiuser'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password for basic authentication',
              jsonSchemaExamples: ['newsecurepass456'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Token for token-based authentication',
              jsonSchemaExamples: ['newabc123token789'],
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'Header name',
                  jsonSchemaExamples: ['X-API-Version'],
                }),
                value: Schema.String.annotate({
                  description: 'Header value',
                  jsonSchemaExamples: ['v2'],
                }),
              }),
            ).annotate({ description: 'Custom HTTP headers for the feed request' }),
          ),
          maxRetries: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(5),
            ).annotate({
              description: 'Maximum number of retry attempts for failed requests',
              jsonSchemaExamples: [3],
            }),
          ),
          cache: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to cache the feed response',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeedsUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID(4)) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
