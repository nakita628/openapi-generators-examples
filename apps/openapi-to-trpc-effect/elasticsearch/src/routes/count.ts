import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  TypesExpandWildcardsSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const countRouter = t.router({
  getCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_score: Schema.optionalKey(Schema.Number),
          preference: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          stats: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
          terminate_after: Schema.optionalKey(Schema.Number),
          q: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, _shards: TypesShardStatisticsSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_score: Schema.optionalKey(Schema.Number),
          preference: Schema.optionalKey(Schema.String),
          routing: Schema.optionalKey(TypesRoutingSchema),
          stats: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
          terminate_after: Schema.optionalKey(Schema.Number),
          q: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, _shards: TypesShardStatisticsSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
