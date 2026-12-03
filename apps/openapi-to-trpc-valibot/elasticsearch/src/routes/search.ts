import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GlobalSearchResponseBodySchema,
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesHitsMetadataSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesProfileSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  GlobalSearchTypesSuggestSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  TypesAggregationsAggregateSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesClusterStatisticsSchema,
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
  TypesRankContainerSchema,
  TypesRetrieverContainerSchema,
  TypesRoutingSchema,
  TypesScriptFieldSchema,
  TypesScriptSourceSchema,
  TypesScrollIdSchema,
  TypesScrollIdsSchema,
  TypesSearchTypeSchema,
  TypesShardStatisticsSchema,
  TypesSlicedScrollSchema,
  TypesSortResultsSchema,
  TypesSuggestModeSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchScroll: t.procedure
    .input(
      v.object({
        scroll: v.optional(TypesDurationSchema, '1d'),
        scroll_id: v.optional(TypesScrollIdSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScroll: t.procedure
    .input(
      v.object({
        scroll: v.optional(TypesDurationSchema, '1d'),
        scroll_id: v.optional(TypesScrollIdSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScroll: t.procedure
    .input(
      v.partial(
        v.object({
          scroll_id: v.pipe(
            TypesScrollIdsSchema,
            v.description('The scroll IDs to clear.\nTo clear all scroll IDs, use `_all`.'),
          ),
        }),
      ),
    )
    .output(
      v.object({
        succeeded: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
          ),
        ),
        num_freed: v.pipe(
          v.number(),
          v.description('The number of scrolling search requests cleared.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchScrollScrollId: t.procedure
    .input(
      v.object({
        scroll_id: TypesScrollIdSchema,
        scroll: v.optional(TypesDurationSchema, '1d'),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScrollScrollId: t.procedure
    .input(
      v.object({
        scroll_id: TypesScrollIdSchema,
        scroll: v.optional(TypesDurationSchema, '1d'),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScrollScrollId: t.procedure
    .input(v.object({ scroll_id: TypesScrollIdsSchema }))
    .output(
      v.object({
        succeeded: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
          ),
        ),
        num_freed: v.pipe(
          v.number(),
          v.description('The number of scrolling search requests cleared.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearch: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        batched_reduce_size: v.optional(v.number(), 512),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_named_queries_score: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(v.number()),
        request_cache: v.optional(v.boolean()),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(v.union([v.array(v.string()), v.string()])),
        stored_fields: v.optional(TypesFieldsSchema),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema, 'missing'),
        suggest_size: v.optional(v.number()),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(v.number(), 0),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
        track_scores: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        version: v.optional(v.boolean(), false),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true'),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_exclude_vectors: v.optional(v.boolean(), false),
        _source_includes: v.optional(TypesFieldsSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        q: v.optional(v.string()),
        size: v.optional(v.number(), 10),
        from: v.optional(v.number(), 0),
        sort: v.optional(v.union([v.string(), v.array(v.string())])),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
        ),
        collapse: v.optional(
          v.pipe(
            GlobalSearchTypesFieldCollapseSchema,
            v.description('Collapses search results the values of the specified field.'),
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        highlight: v.optional(
          v.pipe(
            GlobalSearchTypesHighlightSchema,
            v.description(
              'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
        ),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description(
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
        ),
        knn: v.optional(
          v.pipe(
            v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
            v.description('The approximate kNN search to run.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
        ),
        rank: v.optional(
          v.pipe(
            TypesRankContainerSchema,
            v.description('The Reciprocal Rank Fusion (RRF) to use.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
        ),
        profile: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The search definition using the Query DSL.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
        ),
        rescore: v.optional(
          v.pipe(
            v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
        ),
        retriever: v.optional(
          v.pipe(
            TypesRetrieverContainerSchema,
            v.description(
              'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Used to retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
        slice: v.optional(
          v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Split a scrolled search into multiple slices that can be consumed independently.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(
          v.pipe(
            GlobalSearchTypesSuggesterSchema,
            v.description(
              'Defines a suggester that provides similar looking terms based on a provided text.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
        ),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearch: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        allow_partial_search_results: v.optional(v.boolean(), true),
        analyzer: v.optional(v.string()),
        analyze_wildcard: v.optional(v.boolean(), false),
        batched_reduce_size: v.optional(v.number(), 512),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        default_operator: v.optional(TypesQueryDslOperatorSchema, 'or'),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(TypesFieldsSchema),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_named_queries_score: v.optional(v.boolean(), false),
        lenient: v.optional(v.boolean(), false),
        max_concurrent_shard_requests: v.optional(v.number(), 5),
        preference: v.optional(v.string()),
        pre_filter_shard_size: v.optional(v.number()),
        request_cache: v.optional(v.boolean()),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        stats: v.optional(v.union([v.array(v.string()), v.string()])),
        stored_fields: v.optional(TypesFieldsSchema),
        suggest_field: v.optional(TypesFieldSchema),
        suggest_mode: v.optional(TypesSuggestModeSchema, 'missing'),
        suggest_size: v.optional(v.number()),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(v.number(), 0),
        timeout: v.optional(TypesDurationSchema),
        track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema, '10000'),
        track_scores: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        version: v.optional(v.boolean(), false),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true'),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_exclude_vectors: v.optional(v.boolean(), false),
        _source_includes: v.optional(TypesFieldsSchema),
        seq_no_primary_term: v.optional(v.boolean()),
        q: v.optional(v.string()),
        size: v.optional(v.number(), 10),
        from: v.optional(v.number(), 0),
        sort: v.optional(v.union([v.string(), v.array(v.string())])),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
        ),
        collapse: v.optional(
          v.pipe(
            GlobalSearchTypesFieldCollapseSchema,
            v.description('Collapses search results the values of the specified field.'),
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
          ),
        ),
        highlight: v.optional(
          v.pipe(
            GlobalSearchTypesHighlightSchema,
            v.description(
              'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
        ),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description(
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
        ),
        knn: v.optional(
          v.pipe(
            v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
            v.description('The approximate kNN search to run.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
        ),
        rank: v.optional(
          v.pipe(
            TypesRankContainerSchema,
            v.description('The Reciprocal Rank Fusion (RRF) to use.'),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            ),
          ),
        ),
        post_filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
        ),
        profile: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('The search definition using the Query DSL.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
        ),
        rescore: v.optional(
          v.pipe(
            v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
            v.description(
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
        ),
        retriever: v.optional(
          v.pipe(
            TypesRetrieverContainerSchema,
            v.description(
              'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Used to retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
        slice: v.optional(
          v.pipe(
            TypesSlicedScrollSchema,
            v.description(
              'Split a scrolled search into multiple slices that can be consumed independently.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(TypesQueryDslFieldAndFormatSchema),
            v.description(
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(
          v.pipe(
            GlobalSearchTypesSuggesterSchema,
            v.description(
              'Defines a suggester that provides similar looking terms based on a provided text.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
        ),
        pit: v.optional(
          v.pipe(
            GlobalSearchTypesPointInTimeReferenceSchema,
            v.description(
              'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description(
              'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        ),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTemplate: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        preference: v.optional(v.string()),
        profile: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        took: v.number(),
        timed_out: v.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
        _clusters: v.optional(TypesClusterStatisticsSchema),
        fields: v.optional(v.record(v.string(), v.object({}))),
        max_score: v.optional(v.number()),
        num_reduce_phases: v.optional(v.number()),
        profile: v.optional(GlobalSearchTypesProfileSchema),
        pit_id: v.optional(TypesIdSchema),
        _scroll_id: v.optional(TypesScrollIdSchema),
        suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
        terminated_early: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchTemplate: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        ccs_minimize_roundtrips: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        explain: v.optional(v.boolean(), false),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        preference: v.optional(v.string()),
        profile: v.optional(v.boolean(), false),
        routing: v.optional(TypesRoutingSchema),
        scroll: v.optional(TypesDurationSchema),
        search_type: v.optional(TypesSearchTypeSchema),
        rest_total_hits_as_int: v.optional(v.boolean(), false),
        typed_keys: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        took: v.number(),
        timed_out: v.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
        _clusters: v.optional(TypesClusterStatisticsSchema),
        fields: v.optional(v.record(v.string(), v.object({}))),
        max_score: v.optional(v.number()),
        num_reduce_phases: v.optional(v.number()),
        profile: v.optional(GlobalSearchTypesProfileSchema),
        pit_id: v.optional(TypesIdSchema),
        _scroll_id: v.optional(TypesScrollIdSchema),
        suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
        terminated_early: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
