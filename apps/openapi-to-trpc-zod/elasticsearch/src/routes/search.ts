import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        scroll: TypesDurationSchema.default('1d').exactOptional(),
        scroll_id: TypesScrollIdSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScroll: t.procedure
    .input(
      z.object({
        scroll: TypesDurationSchema.default('1d').exactOptional(),
        scroll_id: TypesScrollIdSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScroll: t.procedure
    .input(
      z.object({
        scroll_id: TypesScrollIdsSchema.meta({
          description: 'The scroll IDs to clear.\nTo clear all scroll IDs, use `_all`.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        succeeded: z
          .boolean()
          .meta({
            description:
              'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
          }),
        num_freed: z
          .number()
          .meta({ description: 'The number of scrolling search requests cleared.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchScrollScrollId: t.procedure
    .input(
      z.object({
        scroll_id: TypesScrollIdSchema,
        scroll: TypesDurationSchema.default('1d').exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScrollScrollId: t.procedure
    .input(
      z.object({
        scroll_id: TypesScrollIdSchema,
        scroll: TypesDurationSchema.default('1d').exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScrollScrollId: t.procedure
    .input(z.object({ scroll_id: TypesScrollIdsSchema }))
    .output(
      z.object({
        succeeded: z
          .boolean()
          .meta({
            description:
              'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
          }),
        num_freed: z
          .number()
          .meta({ description: 'The number of scrolling search requests cleared.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearch: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        batched_reduce_size: z.number().default(512).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_named_queries_score: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        request_cache: z.boolean().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
        suggest_size: z.number().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.number().default(0).exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000').exactOptional(),
        track_scores: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        version: z.boolean().default(false).exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.default('true').exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_exclude_vectors: z.boolean().default(false).exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        size: z.number().default(10).exactOptional(),
        from: z.number().default(0).exactOptional(),
        sort: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
            },
          })
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.meta({
          description: 'Collapses search results the values of the specified field.',
        }).exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.meta({
          description:
            'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
          },
        }).exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({
            description:
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
            },
          })
          .exactOptional(),
        knn: z
          .xor([TypesKnnSearchSchema, z.array(TypesKnnSearchSchema)])
          .meta({
            description: 'The approximate kNN search to run.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
            },
          })
          .exactOptional(),
        rank: TypesRankContainerSchema.meta({
          description: 'The Reciprocal Rank Fusion (RRF) to use.',
        }).exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
          },
        }).exactOptional(),
        profile: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The search definition using the Query DSL.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
          },
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
            },
          })
          .exactOptional(),
        retriever: TypesRetrieverContainerSchema.meta({
          description:
            'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
          },
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Used to retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Split a scrolled search into multiple slices that can be consumed independently.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
          },
        }).exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.meta({
          description:
            'Defines a suggester that provides similar looking terms based on a provided text.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
          },
        }).exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearch: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        allow_partial_search_results: z.boolean().default(true).exactOptional(),
        analyzer: z.string().exactOptional(),
        analyze_wildcard: z.boolean().default(false).exactOptional(),
        batched_reduce_size: z.number().default(512).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: TypesFieldsSchema.exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_named_queries_score: z.boolean().default(false).exactOptional(),
        lenient: z.boolean().default(false).exactOptional(),
        max_concurrent_shard_requests: z.number().default(5).exactOptional(),
        preference: z.string().exactOptional(),
        pre_filter_shard_size: z.number().exactOptional(),
        request_cache: z.boolean().exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        stats: z.xor([z.array(z.string()), z.string()]).exactOptional(),
        stored_fields: TypesFieldsSchema.exactOptional(),
        suggest_field: TypesFieldSchema.exactOptional(),
        suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
        suggest_size: z.number().exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z.number().default(0).exactOptional(),
        timeout: TypesDurationSchema.exactOptional(),
        track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000').exactOptional(),
        track_scores: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        version: z.boolean().default(false).exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.default('true').exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_exclude_vectors: z.boolean().default(false).exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        seq_no_primary_term: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        size: z.number().default(10).exactOptional(),
        from: z.number().default(0).exactOptional(),
        sort: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
            },
          })
          .exactOptional(),
        collapse: GlobalSearchTypesFieldCollapseSchema.meta({
          description: 'Collapses search results the values of the specified field.',
        }).exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by Elasticsearch plugins.',
          })
          .exactOptional(),
        highlight: GlobalSearchTypesHighlightSchema.meta({
          description:
            'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
          },
        }).exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({
            description:
              'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
            },
          })
          .exactOptional(),
        knn: z
          .xor([TypesKnnSearchSchema, z.array(TypesKnnSearchSchema)])
          .meta({
            description: 'The approximate kNN search to run.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
            },
          })
          .exactOptional(),
        rank: TypesRankContainerSchema.meta({
          description: 'The Reciprocal Rank Fusion (RRF) to use.',
        }).exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
          })
          .exactOptional(),
        post_filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
          },
        }).exactOptional(),
        profile: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'The search definition using the Query DSL.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
          },
        }).exactOptional(),
        rescore: z
          .xor([GlobalSearchTypesRescoreSchema, z.array(GlobalSearchTypesRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
            },
          })
          .exactOptional(),
        retriever: TypesRetrieverContainerSchema.meta({
          description:
            'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
          },
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Used to retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
        slice: TypesSlicedScrollSchema.meta({
          description:
            'Split a scrolled search into multiple slices that can be consumed independently.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
          },
        }).exactOptional(),
        fields: z
          .array(TypesQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: GlobalSearchTypesSuggesterSchema.meta({
          description:
            'Defines a suggester that provides similar looking terms based on a provided text.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
          },
        }).exactOptional(),
        pit: GlobalSearchTypesPointInTimeReferenceSchema.meta({
          description:
            'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description:
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
          },
        }).exactOptional(),
      }),
    )
    .output(GlobalSearchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTemplate: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        profile: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        }).exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        took: z.number(),
        timed_out: z.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: z.record(z.string(), TypesAggregationsAggregateSchema).exactOptional(),
        _clusters: TypesClusterStatisticsSchema.exactOptional(),
        fields: z.record(z.string(), z.object({})).exactOptional(),
        max_score: z.number().exactOptional(),
        num_reduce_phases: z.number().exactOptional(),
        profile: GlobalSearchTypesProfileSchema.exactOptional(),
        pit_id: TypesIdSchema.exactOptional(),
        _scroll_id: TypesScrollIdSchema.exactOptional(),
        suggest: z.record(z.string(), z.array(GlobalSearchTypesSuggestSchema)).exactOptional(),
        terminated_early: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchTemplate: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        preference: z.string().exactOptional(),
        profile: z.boolean().default(false).exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        scroll: TypesDurationSchema.exactOptional(),
        search_type: TypesSearchTypeSchema.exactOptional(),
        rest_total_hits_as_int: z.boolean().default(false).exactOptional(),
        typed_keys: z.boolean().default(false).exactOptional(),
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
        }).exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        took: z.number(),
        timed_out: z.boolean(),
        _shards: TypesShardStatisticsSchema,
        hits: GlobalSearchTypesHitsMetadataSchema,
        aggregations: z.record(z.string(), TypesAggregationsAggregateSchema).exactOptional(),
        _clusters: TypesClusterStatisticsSchema.exactOptional(),
        fields: z.record(z.string(), z.object({})).exactOptional(),
        max_score: z.number().exactOptional(),
        num_reduce_phases: z.number().exactOptional(),
        profile: GlobalSearchTypesProfileSchema.exactOptional(),
        pit_id: TypesIdSchema.exactOptional(),
        _scroll_id: TypesScrollIdSchema.exactOptional(),
        suggest: z.record(z.string(), z.array(GlobalSearchTypesSuggestSchema)).exactOptional(),
        terminated_early: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
