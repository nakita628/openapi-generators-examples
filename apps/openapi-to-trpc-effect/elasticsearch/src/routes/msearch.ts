import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GlobalMsearchMultiSearchResultSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchTemplateRequestItemSchema,
  TypesExpandWildcardsSchema,
  TypesIndicesSchema,
  TypesRoutingSchema,
  TypesSearchTypeSchema,
} from '../components'

const t = initTRPC.create()

export const msearchRouter = t.router({
  getMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          index: Schema.optionalKey(TypesIndicesSchema),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(TypesRoutingSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          body: Schema.Array(GlobalMsearchRequestItemSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalMsearchMultiSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          index: Schema.optionalKey(TypesIndicesSchema),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          routing: Schema.optionalKey(TypesRoutingSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          body: Schema.Array(GlobalMsearchRequestItemSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalMsearchMultiSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMsearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: Schema.Array(GlobalMsearchTemplateRequestItemSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalMsearchMultiSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: Schema.Array(GlobalMsearchTemplateRequestItemSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalMsearchMultiSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
