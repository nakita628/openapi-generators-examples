import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: TypesIdSchema,
        keep_alive: v.optional(TypesDurationSchema),
        typed_keys: v.optional(v.boolean()),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
        return_intermediate_results: v.optional(v.boolean()),
      }),
    )
    .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsyncSearchId: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsyncSearchStatusId: t.procedure
    .input(v.object({ id: TypesIdSchema, keep_alive: v.optional(TypesDurationSchema, '5d') }))
    .output(AsyncSearchStatusStatusResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsyncSearch: t.procedure
    .input(
      v.object({
        wait_for_completion_timeout: v.optional(TypesDurationSchema, '1s'),
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        keep_on_completion: v.optional(v.boolean(), false),
        allow_no_indices: v.optional(v.boolean()),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        batched_reduce_size: v.optional(v.number(), 5),
        ccs_minimize_roundtrips: v.optional(v.boolean(), false),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean()),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        lenient: v.optional(v.boolean()),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        preference: v.optional(v.string(), 'random'),
        request_cache: v.optional(v.boolean(), true),
        routing: v.optional(TypesRoutingSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(v.array(v.string())),
        stored_fields: v.optional(TypesFieldsSchema),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema, 'missing'),
        suggest_size: v.optional(v.number()),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema),
        track_scores: v.optional(v.boolean()),
        typed_keys: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        version: v.optional(v.boolean()),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        q: v.optional(v.string()),
        size: v.optional(v.number(), 10),
        from: v.optional(v.number(), 0),
        sort: v.optional(v.union([v.string(), v.array(v.string())])),
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
        collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        highlight: v.optional(GlobalSearchTypesHighlightSchema),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description('Boosts the _score of documents from specified indices.'),
          ),
        ),
        knn: v.optional(
          v.pipe(
            v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
            v.description('Defines the approximate kNN search to run.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(TypesQueryDslQueryContainerSchema),
        profile: v.optional(v.boolean()),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('Defines the search definition using the Query DSL.'),
          ),
        ),
        rescore: v.optional(
          v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(TypesSortResultsSchema),
        slice: v.optional(TypesSlicedScrollSchema),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
            ),
          ),
        ),
        suggest: v.optional(GlobalSearchTypesSuggesterSchema),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
            ),
          ),
        ),
      }),
    )
    .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
