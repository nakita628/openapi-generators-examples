import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonExpandWildcardsSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
} from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidateQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all_shards: Schema.optionalKey(Schema.Boolean),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          rewrite: Schema.optionalKey(Schema.Boolean),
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
          explanations: Schema.optionalKey(
            Schema.Array(IndicesValidateQueryIndicesValidationExplanationSchema),
          ),
          _shards: Schema.optionalKey(CommonShardStatisticsSchema),
          valid: Schema.Boolean,
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postValidateQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all_shards: Schema.optionalKey(Schema.Boolean),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          default_operator: Schema.optionalKey(CommonQueryDslOperatorSchema),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          rewrite: Schema.optionalKey(Schema.Boolean),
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
          explanations: Schema.optionalKey(
            Schema.Array(IndicesValidateQueryIndicesValidationExplanationSchema),
          ),
          _shards: Schema.optionalKey(CommonShardStatisticsSchema),
          valid: Schema.Boolean,
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
