import { os } from '@orpc/server'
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

export const getSearchScroll = os
  .route({
    method: 'GET',
    path: '/_search/scroll',
    tags: ['search'],
    summary: 'Run a scrolling search',
    description:
      'IMPORTANT: The scroll API is no longer recommend for deep pagination. If you need to preserve the index state while paging through more than 10,000 hits, use the `search_after` parameter with a point in time (PIT).\n\nThe scroll API gets large sets of results from a single scrolling search request.\nTo get the necessary scroll ID, submit a search API request that includes an argument for the `scroll` query parameter.\nThe `scroll` parameter indicates how long Elasticsearch should retain the search context for the request.\nThe search response returns a scroll ID in the `_scroll_id` response body parameter.\nYou can then use the scroll ID with the scroll API to retrieve the next batch of results for the request.\nIf the Elasticsearch security features are enabled, the access to the results of a specific scroll ID is restricted to the user or API key that submitted the search.\n\nYou can also use the scroll API to specify a new scroll parameter that extends or shortens the retention period for the search context.\n\nIMPORTANT: Results from a scrolling search reflect the state of the index at the time of the initial search request. Subsequent indexing or document changes only affect later search and scroll requests.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      scroll: TypesDurationSchema.default('1d').exactOptional(),
      scroll_id: TypesScrollIdSchema.exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchScroll = os
  .route({
    method: 'POST',
    path: '/_search/scroll',
    tags: ['search'],
    summary: 'Run a scrolling search',
    description:
      'IMPORTANT: The scroll API is no longer recommend for deep pagination. If you need to preserve the index state while paging through more than 10,000 hits, use the `search_after` parameter with a point in time (PIT).\n\nThe scroll API gets large sets of results from a single scrolling search request.\nTo get the necessary scroll ID, submit a search API request that includes an argument for the `scroll` query parameter.\nThe `scroll` parameter indicates how long Elasticsearch should retain the search context for the request.\nThe search response returns a scroll ID in the `_scroll_id` response body parameter.\nYou can then use the scroll ID with the scroll API to retrieve the next batch of results for the request.\nIf the Elasticsearch security features are enabled, the access to the results of a specific scroll ID is restricted to the user or API key that submitted the search.\n\nYou can also use the scroll API to specify a new scroll parameter that extends or shortens the retention period for the search context.\n\nIMPORTANT: Results from a scrolling search reflect the state of the index at the time of the initial search request. Subsequent indexing or document changes only affect later search and scroll requests.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      scroll: TypesDurationSchema.default('1d').exactOptional(),
      scroll_id: TypesScrollIdSchema.exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSearchScroll = os
  .route({
    method: 'DELETE',
    path: '/_search/scroll',
    tags: ['search'],
    summary: 'Clear a scrolling search',
    description: 'Clear the search context and results for a scrolling search.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchScrollScrollId = os
  .route({
    method: 'GET',
    path: '/_search/scroll/{scroll_id}',
    tags: ['search'],
    summary: 'Run a scrolling search',
    description:
      'IMPORTANT: The scroll API is no longer recommend for deep pagination. If you need to preserve the index state while paging through more than 10,000 hits, use the `search_after` parameter with a point in time (PIT).\n\nThe scroll API gets large sets of results from a single scrolling search request.\nTo get the necessary scroll ID, submit a search API request that includes an argument for the `scroll` query parameter.\nThe `scroll` parameter indicates how long Elasticsearch should retain the search context for the request.\nThe search response returns a scroll ID in the `_scroll_id` response body parameter.\nYou can then use the scroll ID with the scroll API to retrieve the next batch of results for the request.\nIf the Elasticsearch security features are enabled, the access to the results of a specific scroll ID is restricted to the user or API key that submitted the search.\n\nYou can also use the scroll API to specify a new scroll parameter that extends or shortens the retention period for the search context.\n\nIMPORTANT: Results from a scrolling search reflect the state of the index at the time of the initial search request. Subsequent indexing or document changes only affect later search and scroll requests.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      scroll_id: TypesScrollIdSchema,
      scroll: TypesDurationSchema.default('1d').exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchScrollScrollId = os
  .route({
    method: 'POST',
    path: '/_search/scroll/{scroll_id}',
    tags: ['search'],
    summary: 'Run a scrolling search',
    description:
      'IMPORTANT: The scroll API is no longer recommend for deep pagination. If you need to preserve the index state while paging through more than 10,000 hits, use the `search_after` parameter with a point in time (PIT).\n\nThe scroll API gets large sets of results from a single scrolling search request.\nTo get the necessary scroll ID, submit a search API request that includes an argument for the `scroll` query parameter.\nThe `scroll` parameter indicates how long Elasticsearch should retain the search context for the request.\nThe search response returns a scroll ID in the `_scroll_id` response body parameter.\nYou can then use the scroll ID with the scroll API to retrieve the next batch of results for the request.\nIf the Elasticsearch security features are enabled, the access to the results of a specific scroll ID is restricted to the user or API key that submitted the search.\n\nYou can also use the scroll API to specify a new scroll parameter that extends or shortens the retention period for the search context.\n\nIMPORTANT: Results from a scrolling search reflect the state of the index at the time of the initial search request. Subsequent indexing or document changes only affect later search and scroll requests.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      scroll_id: TypesScrollIdSchema,
      scroll: TypesDurationSchema.default('1d').exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSearchScrollScrollId = os
  .route({
    method: 'DELETE',
    path: '/_search/scroll/{scroll_id}',
    tags: ['search'],
    summary: 'Clear a scrolling search',
    description: 'Clear the search context and results for a scrolling search.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearch = os
  .route({
    method: 'GET',
    path: '/_search',
    tags: ['search'],
    summary: 'Run a search',
    description:
      "Get search hits that match the query defined in the request.\nYou can provide search queries using the `q` query string parameter or the request body.\nIf both are specified, only the query parameter is used.\n\nIf the Elasticsearch security features are enabled, you must have the read index privilege for the target data stream, index, or alias. For cross-cluster search, refer to the documentation about configuring CCS privileges.\nTo search a point in time (PIT) for an alias, you must have the `read` index privilege for the alias's data streams or indices.\n\n**Search slicing**\n\nWhen paging through a large number of documents, it can be helpful to split the search into multiple slices to consume them independently with the `slice` and `pit` properties.\nBy default the splitting is done first on the shards, then locally on each shard.\n\nFor instance if the number of shards is equal to 2 and you request 4 slices, the slices 0 and 2 are assigned to the first shard and the slices 1 and 3 are assigned to the second shard.\n\nIMPORTANT: The same point-in-time ID should be used for all slices.\nIf different PIT IDs are used, slices can overlap and miss documents.\nThis situation can occur because, by default, the splitting criterion is based on Lucene document IDs, which are not stable across changes to the index.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      allow_partial_search_results: z.stringbool().default(true).exactOptional(),
      analyzer: z.string().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      batched_reduce_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(512)
        .exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
      df: z.string().exactOptional(),
      docvalue_fields: TypesFieldsSchema.exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      ignore_throttled: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_named_queries_score: z.stringbool().default(false).exactOptional(),
      lenient: z.stringbool().default(false).exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(5)
        .exactOptional(),
      preference: z.string().exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      request_cache: z.stringbool().exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      scroll: TypesDurationSchema.exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      stats: z
        .union([
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
          z.string(),
        ])
        .exactOptional(),
      stored_fields: TypesFieldsSchema.exactOptional(),
      suggest_field: TypesFieldSchema.exactOptional(),
      suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
      suggest_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      suggest_text: z.string().exactOptional(),
      terminate_after: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      timeout: TypesDurationSchema.exactOptional(),
      track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000').exactOptional(),
      track_scores: z.stringbool().default(false).exactOptional(),
      typed_keys: z.stringbool().default(false).exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      version: z.stringbool().default(false).exactOptional(),
      _source: GlobalSearchTypesSourceConfigParamSchema.default('true').exactOptional(),
      _source_excludes: TypesFieldsSchema.exactOptional(),
      _source_exclude_vectors: z.stringbool().default(false).exactOptional(),
      _source_includes: TypesFieldsSchema.exactOptional(),
      seq_no_primary_term: z.stringbool().exactOptional(),
      q: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      sort: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearch = os
  .route({
    method: 'POST',
    path: '/_search',
    tags: ['search'],
    summary: 'Run a search',
    description:
      "Get search hits that match the query defined in the request.\nYou can provide search queries using the `q` query string parameter or the request body.\nIf both are specified, only the query parameter is used.\n\nIf the Elasticsearch security features are enabled, you must have the read index privilege for the target data stream, index, or alias. For cross-cluster search, refer to the documentation about configuring CCS privileges.\nTo search a point in time (PIT) for an alias, you must have the `read` index privilege for the alias's data streams or indices.\n\n**Search slicing**\n\nWhen paging through a large number of documents, it can be helpful to split the search into multiple slices to consume them independently with the `slice` and `pit` properties.\nBy default the splitting is done first on the shards, then locally on each shard.\n\nFor instance if the number of shards is equal to 2 and you request 4 slices, the slices 0 and 2 are assigned to the first shard and the slices 1 and 3 are assigned to the second shard.\n\nIMPORTANT: The same point-in-time ID should be used for all slices.\nIf different PIT IDs are used, slices can overlap and miss documents.\nThis situation can occur because, by default, the splitting criterion is based on Lucene document IDs, which are not stable across changes to the index.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      allow_partial_search_results: z.stringbool().default(true).exactOptional(),
      analyzer: z.string().exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      batched_reduce_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(512)
        .exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
      df: z.string().exactOptional(),
      docvalue_fields: TypesFieldsSchema.exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      ignore_throttled: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_named_queries_score: z.stringbool().default(false).exactOptional(),
      lenient: z.stringbool().default(false).exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(5)
        .exactOptional(),
      preference: z.string().exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      request_cache: z.stringbool().exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      scroll: TypesDurationSchema.exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      stats: z
        .union([
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
          z.string(),
        ])
        .exactOptional(),
      stored_fields: TypesFieldsSchema.exactOptional(),
      suggest_field: TypesFieldSchema.exactOptional(),
      suggest_mode: TypesSuggestModeSchema.default('missing').exactOptional(),
      suggest_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      suggest_text: z.string().exactOptional(),
      terminate_after: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      timeout: TypesDurationSchema.exactOptional(),
      track_total_hits: GlobalSearchTypesTrackHitsSchema.default('10000').exactOptional(),
      track_scores: z.stringbool().default(false).exactOptional(),
      typed_keys: z.stringbool().default(false).exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      version: z.stringbool().default(false).exactOptional(),
      _source: GlobalSearchTypesSourceConfigParamSchema.default('true').exactOptional(),
      _source_excludes: TypesFieldsSchema.exactOptional(),
      _source_exclude_vectors: z.stringbool().default(false).exactOptional(),
      _source_includes: TypesFieldsSchema.exactOptional(),
      seq_no_primary_term: z.stringbool().exactOptional(),
      q: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .exactOptional(),
      sort: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchTemplate = os
  .route({
    method: 'GET',
    path: '/_search/template',
    tags: ['search'],
    summary: 'Run a search with a search template',
    description: '\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      ignore_throttled: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      preference: z.string().exactOptional(),
      profile: z.stringbool().default(false).exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      scroll: TypesDurationSchema.exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      typed_keys: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchTemplate = os
  .route({
    method: 'POST',
    path: '/_search/template',
    tags: ['search'],
    summary: 'Run a search with a search template',
    description: '\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      ignore_throttled: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      preference: z.string().exactOptional(),
      profile: z.stringbool().default(false).exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      scroll: TypesDurationSchema.exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      typed_keys: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
