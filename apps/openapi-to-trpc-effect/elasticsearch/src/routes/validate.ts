import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IndicesValidateQueryIndicesValidationExplanationSchema,
  TypesExpandWildcardsSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidateQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          all_shards: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rewrite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Query in the Lucene query string syntax.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          explanations: Schema.optionalKey(
            Schema.Array(IndicesValidateQueryIndicesValidationExplanationSchema),
          ),
          _shards: Schema.optionalKey(TypesShardStatisticsSchema),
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
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          all_shards: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rewrite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          q: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Query in the Lucene query string syntax.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          explanations: Schema.optionalKey(
            Schema.Array(IndicesValidateQueryIndicesValidationExplanationSchema),
          ),
          _shards: Schema.optionalKey(TypesShardStatisticsSchema),
          valid: Schema.Boolean,
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
