import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: TypesIdSchema,
        keep_alive: TypesDurationSchema.exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.exactOptional(),
        return_intermediate_results: z.boolean().exactOptional(),
      }),
    )
    .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsyncSearchId: t.procedure
    .input(z.object({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsyncSearchStatusId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        keep_alive: TypesDurationSchema.default('5d').exactOptional(),
      }),
    )
    .output(AsyncSearchStatusStatusResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsyncSearch: t.procedure
    .input(
      z.object({
        wait_for_completion_timeout: TypesDurationSchema.default('1s').exactOptional(),
        keep_alive: TypesDurationSchema.default('5d').exactOptional(),
        keep_on_completion: z.boolean().default(false).exactOptional(),
        allow_no_indices: z.boolean().exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        batched_reduce_size: z.number().default(5).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(false).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().exactOptional(),
        ignore_throttled: z.boolean().exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        lenient: z.boolean().exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        request_cache: z.boolean().default(true).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z.array(z.string()).exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
        suggest_size: z.number().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.number().exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.exactOptional(),
        track_scores: z.boolean().exactOptional(),
        typed_keys: z.boolean().exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        version: z.boolean().exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        size: z.number().default(10).exactOptional(),
        from: z.number().default(0).exactOptional(),
        sort: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({ description: 'Boosts the _score of documents from specified indices.' })
          .exactOptional(),
        knn: z
          .xor([TypesKnnSearchSchema, z.array(TypesKnnSearchSchema)])
          .meta({ description: 'Defines the approximate kNN search to run.' })
          .exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.exactOptional(),
        profile: z.boolean().exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'Defines the search definition using the Query DSL.',
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.exactOptional(),
        slice: TypesSlicedScrollSchema.exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
        }).exactOptional(),
      }),
    )
    .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
