import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'scroll?': TypesDurationSchema,
      'scroll_id?': TypesScrollIdSchema,
      'rest_total_hits_as_int?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      'scroll?': TypesDurationSchema,
      'scroll_id?': TypesScrollIdSchema,
      'rest_total_hits_as_int?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      'scroll_id?': TypesScrollIdsSchema.describe(
        'The scroll IDs to clear.\nTo clear all scroll IDs, use `_all`.',
      ),
    }),
  )
  .output(
    type({
      succeeded: type('boolean').describe(
        'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
      ),
      num_freed: type('number').describe('The number of scrolling search requests cleared.'),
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
    type({
      scroll_id: TypesScrollIdSchema,
      'scroll?': TypesDurationSchema,
      'rest_total_hits_as_int?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      scroll_id: TypesScrollIdSchema,
      'scroll?': TypesDurationSchema,
      'rest_total_hits_as_int?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .input(type({ scroll_id: TypesScrollIdsSchema }))
  .output(
    type({
      succeeded: type('boolean').describe(
        'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
      ),
      num_freed: type('number').describe('The number of scrolling search requests cleared.'),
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allow_partial_search_results?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'analyzer?': type('string'),
      'analyze_wildcard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batched_reduce_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ccs_minimize_roundtrips?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'default_operator?': TypesQueryDslOperatorSchema,
      'df?': type('string'),
      'docvalue_fields?': TypesFieldsSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_named_queries_score?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'lenient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_concurrent_shard_requests?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'preference?': type('string'),
      'pre_filter_shard_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'request_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routing?': TypesRoutingSchema,
      'scroll?': TypesDurationSchema,
      'search_type?': TypesSearchTypeSchema,
      'stats?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          type('string'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'stored_fields?': TypesFieldsSchema,
      'suggest_field?': TypesFieldSchema,
      'suggest_mode?': TypesSuggestModeSchema,
      'suggest_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'suggest_text?': type('string'),
      'terminate_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'timeout?': TypesDurationSchema,
      'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
      'track_scores?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rest_total_hits_as_int?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '_source?': GlobalSearchTypesSourceConfigParamSchema,
      '_source_excludes?': TypesFieldsSchema,
      '_source_exclude_vectors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      '_source_includes?': TypesFieldsSchema,
      'seq_no_primary_term?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('string'),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
        'Defines the aggregations that are run as part of the search request.',
      ),
      'collapse?': GlobalSearchTypesFieldCollapseSchema.describe(
        'Collapses search results the values of the specified field.',
      ),
      'ext?': type({ '[string]': type({}) }).describe(
        'Configuration of search extensions defined by Elasticsearch plugins.',
      ),
      'highlight?': GlobalSearchTypesHighlightSchema.describe(
        'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
      ),
      'indices_boost?': type(type({ '[string]': 'number' }))
        .array()
        .describe(
          'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
        ),
      'knn?': type(TypesKnnSearchSchema)
        .or(type(TypesKnnSearchSchema).array())
        .describe('The approximate kNN search to run.'),
      'rank?': TypesRankContainerSchema.describe('The Reciprocal Rank Fusion (RRF) to use.'),
      'min_score?': type('number').describe(
        'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
      ),
      'post_filter?': TypesQueryDslQueryContainerSchema.describe(
        'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
      ),
      'profile?': type('boolean').describe(
        'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
      ),
      'query?': TypesQueryDslQueryContainerSchema.describe(
        'The search definition using the Query DSL.',
      ),
      'rescore?': type(GlobalSearchTypesRescoreSchema)
        .or(type(GlobalSearchTypesRescoreSchema).array())
        .describe(
          'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
        ),
      'retriever?': TypesRetrieverContainerSchema.describe(
        'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
      ),
      'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
        'Retrieve a script evaluation (based on different fields) for each hit.',
      ),
      'search_after?': TypesSortResultsSchema.describe(
        'Used to retrieve the next page of hits using a set of sort values from the previous page.',
      ),
      'slice?': TypesSlicedScrollSchema.describe(
        'Split a scrolled search into multiple slices that can be consumed independently.',
      ),
      'fields?': type(TypesQueryDslFieldAndFormatSchema)
        .array()
        .describe(
          'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
        ),
      'suggest?': GlobalSearchTypesSuggesterSchema.describe(
        'Defines a suggester that provides similar looking terms based on a provided text.',
      ),
      'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
        'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
      ),
      'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
        'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allow_partial_search_results?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'analyzer?': type('string'),
      'analyze_wildcard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batched_reduce_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ccs_minimize_roundtrips?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'default_operator?': TypesQueryDslOperatorSchema,
      'df?': type('string'),
      'docvalue_fields?': TypesFieldsSchema,
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_named_queries_score?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'lenient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_concurrent_shard_requests?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'preference?': type('string'),
      'pre_filter_shard_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'request_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routing?': TypesRoutingSchema,
      'scroll?': TypesDurationSchema,
      'search_type?': TypesSearchTypeSchema,
      'stats?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          type('string'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'stored_fields?': TypesFieldsSchema,
      'suggest_field?': TypesFieldSchema,
      'suggest_mode?': TypesSuggestModeSchema,
      'suggest_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'suggest_text?': type('string'),
      'terminate_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'timeout?': TypesDurationSchema,
      'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
      'track_scores?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rest_total_hits_as_int?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '_source?': GlobalSearchTypesSourceConfigParamSchema,
      '_source_excludes?': TypesFieldsSchema,
      '_source_exclude_vectors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      '_source_includes?': TypesFieldsSchema,
      'seq_no_primary_term?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('string'),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }).describe(
        'Defines the aggregations that are run as part of the search request.',
      ),
      'collapse?': GlobalSearchTypesFieldCollapseSchema.describe(
        'Collapses search results the values of the specified field.',
      ),
      'ext?': type({ '[string]': type({}) }).describe(
        'Configuration of search extensions defined by Elasticsearch plugins.',
      ),
      'highlight?': GlobalSearchTypesHighlightSchema.describe(
        'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
      ),
      'indices_boost?': type(type({ '[string]': 'number' }))
        .array()
        .describe(
          'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
        ),
      'knn?': type(TypesKnnSearchSchema)
        .or(type(TypesKnnSearchSchema).array())
        .describe('The approximate kNN search to run.'),
      'rank?': TypesRankContainerSchema.describe('The Reciprocal Rank Fusion (RRF) to use.'),
      'min_score?': type('number').describe(
        'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
      ),
      'post_filter?': TypesQueryDslQueryContainerSchema.describe(
        'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
      ),
      'profile?': type('boolean').describe(
        'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
      ),
      'query?': TypesQueryDslQueryContainerSchema.describe(
        'The search definition using the Query DSL.',
      ),
      'rescore?': type(GlobalSearchTypesRescoreSchema)
        .or(type(GlobalSearchTypesRescoreSchema).array())
        .describe(
          'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
        ),
      'retriever?': TypesRetrieverContainerSchema.describe(
        'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
      ),
      'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
        'Retrieve a script evaluation (based on different fields) for each hit.',
      ),
      'search_after?': TypesSortResultsSchema.describe(
        'Used to retrieve the next page of hits using a set of sort values from the previous page.',
      ),
      'slice?': TypesSlicedScrollSchema.describe(
        'Split a scrolled search into multiple slices that can be consumed independently.',
      ),
      'fields?': type(TypesQueryDslFieldAndFormatSchema)
        .array()
        .describe(
          'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
        ),
      'suggest?': GlobalSearchTypesSuggesterSchema.describe(
        'Defines a suggester that provides similar looking terms based on a provided text.',
      ),
      'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
        'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
      ),
      'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
        'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ccs_minimize_roundtrips?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'preference?': type('string'),
      'profile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routing?': TypesRoutingSchema,
      'scroll?': TypesDurationSchema,
      'search_type?': TypesSearchTypeSchema,
      'rest_total_hits_as_int?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': TypesIdSchema.describe(
        'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
      ),
      'params?': type({ '[string]': type({}) }).describe(
        'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      ),
      'source?': TypesScriptSourceSchema.describe(
        "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
      ),
    }),
  )
  .output(
    type({
      took: 'number',
      timed_out: 'boolean',
      _shards: TypesShardStatisticsSchema,
      hits: GlobalSearchTypesHitsMetadataSchema,
      'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
      '_clusters?': TypesClusterStatisticsSchema,
      'fields?': type({ '[string]': type({}) }),
      'max_score?': 'number',
      'num_reduce_phases?': 'number',
      'profile?': GlobalSearchTypesProfileSchema,
      'pit_id?': TypesIdSchema,
      '_scroll_id?': TypesScrollIdSchema,
      'suggest?': type({ '[string]': type(GlobalSearchTypesSuggestSchema).array() }),
      'terminated_early?': 'boolean',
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ccs_minimize_roundtrips?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'preference?': type('string'),
      'profile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routing?': TypesRoutingSchema,
      'scroll?': TypesDurationSchema,
      'search_type?': TypesSearchTypeSchema,
      'rest_total_hits_as_int?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': TypesIdSchema.describe(
        'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
      ),
      'params?': type({ '[string]': type({}) }).describe(
        'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      ),
      'source?': TypesScriptSourceSchema.describe(
        "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
      ),
    }),
  )
  .output(
    type({
      took: 'number',
      timed_out: 'boolean',
      _shards: TypesShardStatisticsSchema,
      hits: GlobalSearchTypesHitsMetadataSchema,
      'aggregations?': type({ '[string]': TypesAggregationsAggregateSchema }),
      '_clusters?': TypesClusterStatisticsSchema,
      'fields?': type({ '[string]': type({}) }),
      'max_score?': 'number',
      'num_reduce_phases?': 'number',
      'profile?': GlobalSearchTypesProfileSchema,
      'pit_id?': TypesIdSchema,
      '_scroll_id?': TypesScrollIdSchema,
      'suggest?': type({ '[string]': type(GlobalSearchTypesSuggestSchema).array() }),
      'terminated_early?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
