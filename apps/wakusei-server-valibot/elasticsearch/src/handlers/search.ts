import { os } from '@orpc/server'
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
    v.object({
      scroll: v.optional(v.optional(TypesDurationSchema, '1d')),
      scroll_id: v.optional(TypesScrollIdSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      scroll: v.optional(v.optional(TypesDurationSchema, '1d')),
      scroll_id: v.optional(TypesScrollIdSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      scroll_id: TypesScrollIdSchema,
      scroll: v.optional(v.optional(TypesDurationSchema, '1d')),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      scroll_id: TypesScrollIdSchema,
      scroll: v.optional(v.optional(TypesDurationSchema, '1d')),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      allow_partial_search_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      batched_reduce_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      docvalue_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      ignore_throttled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_named_queries_score: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      max_concurrent_shard_requests: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      preference: v.optional(v.string()),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      request_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      stats: v.optional(
        v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.string(),
        ]),
      ),
      stored_fields: v.optional(TypesFieldsSchema),
      suggest_field: v.optional(TypesFieldSchema),
      suggest_mode: v.optional(v.optional(TypesSuggestModeSchema, 'missing')),
      suggest_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      suggest_text: v.optional(v.string()),
      terminate_after: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(TypesDurationSchema),
      track_total_hits: v.optional(v.optional(GlobalSearchTypesTrackHitsSchema, '10000')),
      track_scores: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      _source: v.optional(v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true')),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_exclude_vectors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      _source_includes: v.optional(TypesFieldsSchema),
      seq_no_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      q: v.optional(v.string()),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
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
        v.pipe(TypesRankContainerSchema, v.description('The Reciprocal Rank Fusion (RRF) to use.')),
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
      profile: v.optional(
        v.pipe(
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
    v.object({
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      allow_partial_search_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      batched_reduce_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      docvalue_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      ignore_throttled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_named_queries_score: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      max_concurrent_shard_requests: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      preference: v.optional(v.string()),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      request_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      stats: v.optional(
        v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.string(),
        ]),
      ),
      stored_fields: v.optional(TypesFieldsSchema),
      suggest_field: v.optional(TypesFieldSchema),
      suggest_mode: v.optional(v.optional(TypesSuggestModeSchema, 'missing')),
      suggest_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      suggest_text: v.optional(v.string()),
      terminate_after: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeout: v.optional(TypesDurationSchema),
      track_total_hits: v.optional(v.optional(GlobalSearchTypesTrackHitsSchema, '10000')),
      track_scores: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      _source: v.optional(v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true')),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_exclude_vectors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      _source_includes: v.optional(TypesFieldsSchema),
      seq_no_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      q: v.optional(v.string()),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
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
        v.pipe(TypesRankContainerSchema, v.description('The Reciprocal Rank Fusion (RRF) to use.')),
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
      profile: v.optional(
        v.pipe(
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
    v.object({
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      ignore_throttled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      preference: v.optional(v.string()),
      profile: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      ignore_throttled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      preference: v.optional(v.string()),
      profile: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
