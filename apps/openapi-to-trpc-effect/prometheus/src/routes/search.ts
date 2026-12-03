import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchMetricNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'search[]': Schema.optionalKey(Schema.Array(Schema.String)),
          search_expr: Schema.optionalKey(Schema.String),
          fuzz_threshold: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          fuzz_alg: Schema.optionalKey(
            Schema.Literals(['subsequence', 'jarowinkler']).annotate({
              jsonSchemaExamples: ['subsequence'],
            }),
          ),
          case_sensitive: Schema.optionalKey(Schema.Boolean),
          sort_by: Schema.optionalKey(
            Schema.Literals(['alpha', 'score']).annotate({ jsonSchemaExamples: ['alpha'] }),
          ),
          sort_dir: Schema.optionalKey(
            Schema.Literals(['asc', 'dsc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          include_score: Schema.optionalKey(Schema.Boolean),
          cursor: Schema.optionalKey(Schema.String),
          include_metadata: Schema.optionalKey(Schema.Boolean),
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
          batch_size: Schema.Union([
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchMetricNames: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchLabelNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'search[]': Schema.optionalKey(Schema.Array(Schema.String)),
          search_expr: Schema.optionalKey(Schema.String),
          fuzz_threshold: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          fuzz_alg: Schema.optionalKey(
            Schema.Literals(['subsequence', 'jarowinkler']).annotate({
              jsonSchemaExamples: ['subsequence'],
            }),
          ),
          case_sensitive: Schema.optionalKey(Schema.Boolean),
          sort_by: Schema.optionalKey(
            Schema.Literals(['alpha', 'score']).annotate({ jsonSchemaExamples: ['alpha'] }),
          ),
          sort_dir: Schema.optionalKey(
            Schema.Literals(['asc', 'dsc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          include_score: Schema.optionalKey(Schema.Boolean),
          cursor: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
          batch_size: Schema.Union([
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchLabelNames: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchLabelValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label: Schema.optionalKey(Schema.String),
          'match[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'search[]': Schema.optionalKey(Schema.Array(Schema.String)),
          search_expr: Schema.optionalKey(Schema.String),
          fuzz_threshold: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          fuzz_alg: Schema.optionalKey(
            Schema.Literals(['subsequence', 'jarowinkler']).annotate({
              jsonSchemaExamples: ['subsequence'],
            }),
          ),
          case_sensitive: Schema.optionalKey(Schema.Boolean),
          sort_by: Schema.optionalKey(
            Schema.Literals(['alpha', 'score']).annotate({ jsonSchemaExamples: ['alpha'] }),
          ),
          sort_dir: Schema.optionalKey(
            Schema.Literals(['asc', 'dsc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          include_score: Schema.optionalKey(Schema.Boolean),
          cursor: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
          batch_size: Schema.Union([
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchLabelValues: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
