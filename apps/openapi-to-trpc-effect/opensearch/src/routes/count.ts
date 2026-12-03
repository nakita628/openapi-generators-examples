import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CommonExpandWildcardsSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
} from '../components'

const t = initTRPC.create()

export const countRouter = t.router({
  getCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          min_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          terminate_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terminated_early: Schema.optionalKey(Schema.Boolean),
          count: Schema.Union([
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
          _shards: CommonShardStatisticsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          min_score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          terminate_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terminated_early: Schema.optionalKey(Schema.Boolean),
          count: Schema.Union([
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
          _shards: CommonShardStatisticsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
