import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AsyncSearchStatusStatusResponseBaseSchema,
  AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema,
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesKnnSearchSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRoutingSchema,
  TypesScriptFieldSchema,
  TypesSearchTypeSchema,
  TypesSlicedScrollSchema,
  TypesSortResultsSchema,
  TypesSuggestModeSchema,
} from '../components'

const t = initTRPC.create()

export const asyncSearchRouter = t.router({
  getAsyncSearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          keep_alive: Schema.optionalKey(TypesDurationSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          wait_for_completion_timeout: Schema.optionalKey(TypesDurationSchema),
          return_intermediate_results: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsyncSearchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsyncSearchStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          keep_alive: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('5d'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsyncSearchStatusStatusResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsyncSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wait_for_completion_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1s')),
          ),
          keep_alive: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('5d'))),
          keep_on_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          batched_reduce_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.optionalKey(Schema.Boolean),
          ignore_throttled: Schema.optionalKey(Schema.Boolean),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          lenient: Schema.optionalKey(Schema.Boolean),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          request_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          stats: Schema.optionalKey(Schema.Array(Schema.String)),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          suggest_field: Schema.optionalKey(TypesFieldSchema),
          suggest_mode: TypesSuggestModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('missing')),
          ),
          suggest_size: Schema.optionalKey(Schema.Number),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.optionalKey(Schema.Number),
          timeout: Schema.optionalKey(TypesDurationSchema),
          track_total_hits: Schema.optionalKey(GlobalSearchTypesTrackHitsSchema),
          track_scores: Schema.optionalKey(Schema.Boolean),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          version: Schema.optionalKey(Schema.Boolean),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigParamSchema),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema),
          ),
          collapse: Schema.optionalKey(GlobalSearchTypesFieldCollapseSchema),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(GlobalSearchTypesHighlightSchema),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description: 'Boosts the _score of documents from specified indices.',
            }),
          ),
          knn: Schema.optionalKey(
            Schema.Union([TypesKnnSearchSchema, Schema.Array(TypesKnnSearchSchema)]).annotate({
              description: 'Defines the approximate kNN search to run.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Schema.optionalKey(TypesQueryDslQueryContainerSchema),
          profile: Schema.optionalKey(Schema.Boolean),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'Defines the search definition using the Query DSL.',
            }),
          ),
          rescore: Schema.optionalKey(
            Schema.Union([
              GlobalSearchTypesRescoreSchema,
              Schema.Array(GlobalSearchTypesRescoreSchema),
            ]),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(TypesSortResultsSchema),
          slice: Schema.optionalKey(TypesSlicedScrollSchema),
          fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(GlobalSearchTypesSuggesterSchema),
          pit: Schema.optionalKey(
            GlobalSearchTypesPointInTimeReferenceSchema.annotate({
              description:
                'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
