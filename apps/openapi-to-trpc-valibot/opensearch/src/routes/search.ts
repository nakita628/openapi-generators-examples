import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonAggregationsAggregationContainerSchema,
  CommonDerivedFieldSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIndicesSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonScriptFieldSchema,
  CommonScrollIdSchema,
  CommonScrollIdsSchema,
  CommonSearchTypeSchema,
  CommonSlicedScrollSchema,
  CommonSortResultsSchema,
  CommonStringOrStringArraySchema,
  CommonSuggestModeSchema,
  CorePitDeletedPitSchema,
  CorePitPitDetailSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchRescoreSchema,
  CoreSearchSearchResponseSchema,
  CoreSearchSearchResultSchema,
  CoreSearchSourceConfigParamSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  SearchPipelineCommonPhaseResultsProcessorSchema,
  SearchPipelineCommonRequestProcessorSchema,
  SearchPipelineCommonResponseProcessorSchema,
  SearchPipelineCommonSearchPipelineMapSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.object({
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        allow_no_indices: v.optional(v.boolean()),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        batched_reduce_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          512,
        ),
        cancel_after_time_interval: v.optional(CommonDurationSchema),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(CommonFieldsSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        from: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        include_named_queries_score: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          ),
        ),
        index: v.optional(CommonIndicesSchema),
        lenient: v.optional(v.boolean()),
        max_concurrent_shard_requests: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        phase_took: v.optional(v.boolean(), false),
        pre_filter_shard_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        request_cache: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sort: v.optional(CommonStringOrStringArraySchema),
        stats: v.optional(v.array(v.string())),
        stored_fields: v.optional(CommonFieldsSchema),
        suggest_field: v.optional(CommonFieldSchema),
        suggest_mode: v.optional(CommonSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        timeout: v.optional(CommonDurationSchema),
        track_scores: v.optional(v.boolean()),
        track_total_hits: v.optional(CoreSearchTrackHitsSchema),
        typed_keys: v.optional(v.boolean()),
        verbose_pipeline: v.optional(v.boolean()),
        version: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), CommonAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
          ),
        ),
        aggs: v.optional(
          v.pipe(
            v.record(v.string(), CommonAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
          ),
        ),
        collapse: v.optional(CoreSearchFieldCollapseSchema),
        ext: v.optional(
          v.pipe(
            v.any(),
            v.description('Configuration of search extensions defined by OpenSearch plugins.'),
          ),
        ),
        highlight: v.optional(CoreSearchHighlightSchema),
        indices_boost: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              ),
            ),
            v.description('Boosts the `_score` of documents from specified indexes.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            ),
          ),
        ),
        post_filter: v.optional(CommonQueryDslQueryContainerSchema),
        profile: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            ),
          ),
        ),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        rescore: v.optional(
          v.pipe(
            v.union([CoreSearchRescoreSchema, v.array(CoreSearchRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), CommonScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(CommonSortResultsSchema),
        slice: v.optional(CommonSlicedScrollSchema),
        fields: v.optional(
          v.pipe(
            v.array(CommonQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(CoreSearchSuggesterSchema),
        pit: v.optional(CoreSearchPointInTimeReferenceSchema),
        derived: v.optional(v.record(v.string(), CommonDerivedFieldSchema)),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearch: t.procedure
    .input(
      v.object({
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        allow_no_indices: v.optional(v.boolean()),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyze_wildcard: v.optional(v.boolean(), false),
        analyzer: v.optional(v.string()),
        batched_reduce_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          512,
        ),
        cancel_after_time_interval: v.optional(CommonDurationSchema),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(CommonFieldsSchema),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        from: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        include_named_queries_score: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          ),
        ),
        index: v.optional(CommonIndicesSchema),
        lenient: v.optional(v.boolean()),
        max_concurrent_shard_requests: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
        phase_took: v.optional(v.boolean(), false),
        pre_filter_shard_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        request_cache: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        sort: v.optional(CommonStringOrStringArraySchema),
        stats: v.optional(v.array(v.string())),
        stored_fields: v.optional(CommonFieldsSchema),
        suggest_field: v.optional(CommonFieldSchema),
        suggest_mode: v.optional(CommonSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        timeout: v.optional(CommonDurationSchema),
        track_scores: v.optional(v.boolean()),
        track_total_hits: v.optional(CoreSearchTrackHitsSchema),
        typed_keys: v.optional(v.boolean()),
        verbose_pipeline: v.optional(v.boolean()),
        version: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), CommonAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
          ),
        ),
        aggs: v.optional(
          v.pipe(
            v.record(v.string(), CommonAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
          ),
        ),
        collapse: v.optional(CoreSearchFieldCollapseSchema),
        ext: v.optional(
          v.pipe(
            v.any(),
            v.description('Configuration of search extensions defined by OpenSearch plugins.'),
          ),
        ),
        highlight: v.optional(CoreSearchHighlightSchema),
        indices_boost: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              ),
            ),
            v.description('Boosts the `_score` of documents from specified indexes.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            ),
          ),
        ),
        post_filter: v.optional(CommonQueryDslQueryContainerSchema),
        profile: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            ),
          ),
        ),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        rescore: v.optional(
          v.pipe(
            v.union([CoreSearchRescoreSchema, v.array(CoreSearchRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), CommonScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(CommonSortResultsSchema),
        slice: v.optional(CommonSlicedScrollSchema),
        fields: v.optional(
          v.pipe(
            v.array(CommonQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(CoreSearchSuggesterSchema),
        pit: v.optional(CoreSearchPointInTimeReferenceSchema),
        derived: v.optional(v.record(v.string(), CommonDerivedFieldSchema)),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPipeline: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SearchPipelineCommonSearchPipelineMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPipelineId: t.procedure
    .input(
      v.object({
        id: v.string(),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SearchPipelineCommonSearchPipelineMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSearchPipelineId: t.procedure
    .input(
      v.object({
        id: v.string(),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        description: v.optional(v.string()),
        version: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        request_processors: v.optional(v.array(SearchPipelineCommonRequestProcessorSchema)),
        response_processors: v.optional(v.array(SearchPipelineCommonResponseProcessorSchema)),
        phase_results_processors: v.optional(
          v.array(SearchPipelineCommonPhaseResultsProcessorSchema),
        ),
      }),
    )
    .output(v.partial(v.object({ acknowledged: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchPipelineId: t.procedure
    .input(
      v.object({
        id: v.string(),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.partial(v.object({ acknowledged: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchPointInTime: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        pit_id: v.array(v.string()),
      }),
    )
    .output(v.partial(v.object({ pits: v.array(CorePitDeletedPitSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPointInTimeAll: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.partial(v.object({ pits: v.array(CorePitPitDetailSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchPointInTimeAll: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.partial(v.object({ pits: v.array(CorePitDeletedPitSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchScroll: t.procedure
    .input(
      v.object({
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        scroll: v.optional(CommonDurationSchema),
        scroll_id: v.optional(CommonScrollIdSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScroll: t.procedure
    .input(
      v.object({
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        scroll: v.optional(CommonDurationSchema),
        scroll_id: v.optional(CommonScrollIdSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScroll: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        scroll_id: v.optional(CommonScrollIdsSchema),
      }),
    )
    .output(
      v.object({
        succeeded: v.boolean(),
        num_freed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchScrollScrollId: t.procedure
    .input(
      v.object({
        scroll_id: CommonScrollIdSchema,
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        scroll: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScrollScrollId: t.procedure
    .input(
      v.object({
        scroll_id: CommonScrollIdSchema,
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        scroll: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScrollScrollId: t.procedure
    .input(
      v.object({
        scroll_id: CommonScrollIdsSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        succeeded: v.boolean(),
        num_freed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTemplate: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        phase_took: v.optional(v.boolean(), false),
        preference: v.optional(v.string(), 'random'),
        profile: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        id: v.optional(CommonIdSchema),
        params: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        CoreSearchSearchResultSchema,
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchTemplate: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(v.boolean()),
        ignore_throttled: v.optional(v.boolean()),
        ignore_unavailable: v.optional(v.boolean()),
        phase_took: v.optional(v.boolean(), false),
        preference: v.optional(v.string(), 'random'),
        profile: v.optional(v.boolean()),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        id: v.optional(CommonIdSchema),
        params: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        CoreSearchSearchResultSchema,
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
