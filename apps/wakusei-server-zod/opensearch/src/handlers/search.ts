import { os } from '@orpc/server'
import * as z from 'zod'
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

export const getSearch = os
  .route({ method: 'GET', path: '/_search', description: 'Returns results matching a query.' })
  .input(
    z.object({
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      allow_partial_search_results: z.stringbool().default(true).exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      batched_reduce_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(512)
        .exactOptional(),
      cancel_after_time_interval: CommonDurationSchema.exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      docvalue_fields: CommonFieldsSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_named_queries_score: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
        })
        .exactOptional(),
      index: CommonIndicesSchema.exactOptional(),
      lenient: z.stringbool().exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      phase_took: z.stringbool().default(false).exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      request_cache: z.stringbool().exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      search_pipeline: z
        .string()
        .meta({
          description: 'Customizable sequence of processing stages applied to search queries.',
        })
        .exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      seq_no_primary_term: z.stringbool().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      sort: CommonStringOrStringArraySchema.exactOptional(),
      stats: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      suggest_field: CommonFieldSchema.exactOptional(),
      suggest_mode: CommonSuggestModeSchema.exactOptional(),
      suggest_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      suggest_text: z.string().exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      track_scores: z.stringbool().exactOptional(),
      track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      verbose_pipeline: z.stringbool().exactOptional(),
      version: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      aggregations: z
        .record(z.string(), CommonAggregationsAggregationContainerSchema)
        .meta({
          description: 'Defines the aggregations that are run as part of the search request.',
        })
        .exactOptional(),
      aggs: z
        .record(z.string(), CommonAggregationsAggregationContainerSchema)
        .meta({
          description: 'Defines the aggregations that are run as part of the search request.',
        })
        .exactOptional(),
      collapse: CoreSearchFieldCollapseSchema.exactOptional(),
      ext: z
        .any()
        .meta({ description: 'Configuration of search extensions defined by OpenSearch plugins.' })
        .exactOptional(),
      highlight: CoreSearchHighlightSchema.exactOptional(),
      indices_boost: z
        .array(z.record(z.string(), z.float32()))
        .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
        .exactOptional(),
      min_score: z
        .float32()
        .meta({
          description:
            'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
        })
        .exactOptional(),
      post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      profile: z
        .boolean()
        .meta({
          description:
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        })
        .exactOptional(),
      query: CommonQueryDslQueryContainerSchema.exactOptional(),
      rescore: z
        .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
        .meta({
          description:
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
        })
        .exactOptional(),
      script_fields: z
        .record(z.string(), CommonScriptFieldSchema)
        .meta({
          description: 'Retrieve a script evaluation (based on different fields) for each hit.',
        })
        .exactOptional(),
      search_after: CommonSortResultsSchema.exactOptional(),
      slice: CommonSlicedScrollSchema.exactOptional(),
      fields: z
        .array(CommonQueryDslFieldAndFormatSchema)
        .meta({
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
        })
        .exactOptional(),
      suggest: CoreSearchSuggesterSchema.exactOptional(),
      pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
      derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
    }),
  )
  .output(CoreSearchSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearch = os
  .route({ method: 'POST', path: '/_search', description: 'Returns results matching a query.' })
  .input(
    z.object({
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      allow_partial_search_results: z.stringbool().default(true).exactOptional(),
      analyze_wildcard: z.stringbool().default(false).exactOptional(),
      analyzer: z.string().exactOptional(),
      batched_reduce_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(512)
        .exactOptional(),
      cancel_after_time_interval: CommonDurationSchema.exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      default_operator: CommonQueryDslOperatorSchema.exactOptional(),
      df: z.string().exactOptional(),
      docvalue_fields: CommonFieldsSchema.exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      include_named_queries_score: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
        })
        .exactOptional(),
      index: CommonIndicesSchema.exactOptional(),
      lenient: z.stringbool().exactOptional(),
      max_concurrent_shard_requests: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      phase_took: z.stringbool().default(false).exactOptional(),
      pre_filter_shard_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      preference: z.string().default('random').exactOptional(),
      q: z.string().exactOptional(),
      request_cache: z.stringbool().exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      search_pipeline: z
        .string()
        .meta({
          description: 'Customizable sequence of processing stages applied to search queries.',
        })
        .exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      seq_no_primary_term: z.stringbool().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      sort: CommonStringOrStringArraySchema.exactOptional(),
      stats: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      suggest_field: CommonFieldSchema.exactOptional(),
      suggest_mode: CommonSuggestModeSchema.exactOptional(),
      suggest_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      suggest_text: z.string().exactOptional(),
      terminate_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      track_scores: z.stringbool().exactOptional(),
      track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      verbose_pipeline: z.stringbool().exactOptional(),
      version: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      aggregations: z
        .record(z.string(), CommonAggregationsAggregationContainerSchema)
        .meta({
          description: 'Defines the aggregations that are run as part of the search request.',
        })
        .exactOptional(),
      aggs: z
        .record(z.string(), CommonAggregationsAggregationContainerSchema)
        .meta({
          description: 'Defines the aggregations that are run as part of the search request.',
        })
        .exactOptional(),
      collapse: CoreSearchFieldCollapseSchema.exactOptional(),
      ext: z
        .any()
        .meta({ description: 'Configuration of search extensions defined by OpenSearch plugins.' })
        .exactOptional(),
      highlight: CoreSearchHighlightSchema.exactOptional(),
      indices_boost: z
        .array(z.record(z.string(), z.float32()))
        .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
        .exactOptional(),
      min_score: z
        .float32()
        .meta({
          description:
            'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
        })
        .exactOptional(),
      post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      profile: z
        .boolean()
        .meta({
          description:
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        })
        .exactOptional(),
      query: CommonQueryDslQueryContainerSchema.exactOptional(),
      rescore: z
        .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
        .meta({
          description:
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
        })
        .exactOptional(),
      script_fields: z
        .record(z.string(), CommonScriptFieldSchema)
        .meta({
          description: 'Retrieve a script evaluation (based on different fields) for each hit.',
        })
        .exactOptional(),
      search_after: CommonSortResultsSchema.exactOptional(),
      slice: CommonSlicedScrollSchema.exactOptional(),
      fields: z
        .array(CommonQueryDslFieldAndFormatSchema)
        .meta({
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
        })
        .exactOptional(),
      suggest: CoreSearchSuggesterSchema.exactOptional(),
      pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
      derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
    }),
  )
  .output(CoreSearchSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchPipeline = os
  .route({
    method: 'GET',
    path: '/_search/pipeline',
    description: 'Retrieves information about a specified search pipeline.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SearchPipelineCommonSearchPipelineMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchPipelineId = os
  .route({
    method: 'GET',
    path: '/_search/pipeline/{id}',
    description: 'Retrieves information about a specified search pipeline.',
  })
  .input(
    z.object({
      id: z.string(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SearchPipelineCommonSearchPipelineMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSearchPipelineId = os
  .route({
    method: 'PUT',
    path: '/_search/pipeline/{id}',
    description: 'Creates or replaces the specified search pipeline.',
  })
  .input(
    z.object({
      id: z.string(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      description: z.string().exactOptional(),
      version: z.int32().exactOptional(),
      request_processors: z.array(SearchPipelineCommonRequestProcessorSchema).exactOptional(),
      response_processors: z.array(SearchPipelineCommonResponseProcessorSchema).exactOptional(),
      phase_results_processors: z
        .array(SearchPipelineCommonPhaseResultsProcessorSchema)
        .exactOptional(),
    }),
  )
  .output(z.object({ acknowledged: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSearchPipelineId = os
  .route({
    method: 'DELETE',
    path: '/_search/pipeline/{id}',
    description: 'Deletes the specified search pipeline.',
  })
  .input(
    z.object({
      id: z.string(),
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ acknowledged: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSearchPointInTime = os
  .route({
    method: 'DELETE',
    path: '/_search/point_in_time',
    description: 'Deletes one or more point in time searches based on the IDs passed.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      pit_id: z.array(z.string()),
    }),
  )
  .output(z.object({ pits: z.array(CorePitDeletedPitSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchPointInTimeAll = os
  .route({
    method: 'GET',
    path: '/_search/point_in_time/_all',
    description: 'Lists all active point in time searches.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ pits: z.array(CorePitPitDetailSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSearchPointInTimeAll = os
  .route({
    method: 'DELETE',
    path: '/_search/point_in_time/_all',
    description: 'Deletes all active point in time searches.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ pits: z.array(CorePitDeletedPitSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchScroll = os
  .route({
    method: 'GET',
    path: '/_search/scroll',
    description: 'Allows to retrieve a large numbers of results from a single search request.',
  })
  .input(
    z.object({
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      scroll_id: CommonScrollIdSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreSearchSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchScroll = os
  .route({
    method: 'POST',
    path: '/_search/scroll',
    description: 'Allows to retrieve a large numbers of results from a single search request.',
  })
  .input(
    z.object({
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      scroll_id: CommonScrollIdSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreSearchSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSearchScroll = os
  .route({
    method: 'DELETE',
    path: '/_search/scroll',
    description: 'Explicitly clears the search context for a scroll.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      scroll_id: CommonScrollIdsSchema.exactOptional(),
    }),
  )
  .output(z.object({ succeeded: z.boolean(), num_freed: z.int32() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchScrollScrollId = os
  .route({
    method: 'GET',
    path: '/_search/scroll/{scroll_id}',
    description: 'Allows to retrieve a large numbers of results from a single search request.',
    deprecated: true,
  })
  .input(
    z.object({
      scroll_id: CommonScrollIdSchema,
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreSearchSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchScrollScrollId = os
  .route({
    method: 'POST',
    path: '/_search/scroll/{scroll_id}',
    description: 'Allows to retrieve a large numbers of results from a single search request.',
    deprecated: true,
  })
  .input(
    z.object({
      scroll_id: CommonScrollIdSchema,
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreSearchSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSearchScrollScrollId = os
  .route({
    method: 'DELETE',
    path: '/_search/scroll/{scroll_id}',
    description: 'Explicitly clears the search context for a scroll.',
    deprecated: true,
  })
  .input(
    z.object({
      scroll_id: CommonScrollIdsSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ succeeded: z.boolean(), num_freed: z.int32() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchTemplate = os
  .route({
    method: 'GET',
    path: '/_search/template',
    description: 'Allows to use the Mustache language to pre-render a search definition.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      phase_took: z.stringbool().default(false).exactOptional(),
      preference: z.string().default('random').exactOptional(),
      profile: z.stringbool().exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      search_pipeline: z
        .string()
        .meta({
          description: 'Customizable sequence of processing stages applied to search queries.',
        })
        .exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      id: CommonIdSchema.exactOptional(),
      params: z
        .any()
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(CoreSearchSearchResultSchema, z.object({ status: z.int32().exactOptional() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchTemplate = os
  .route({
    method: 'POST',
    path: '/_search/template',
    description: 'Allows to use the Mustache language to pre-render a search definition.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      explain: z.stringbool().exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      phase_took: z.stringbool().default(false).exactOptional(),
      preference: z.string().default('random').exactOptional(),
      profile: z.stringbool().exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      search_pipeline: z
        .string()
        .meta({
          description: 'Customizable sequence of processing stages applied to search queries.',
        })
        .exactOptional(),
      search_type: CommonSearchTypeSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      id: CommonIdSchema.exactOptional(),
      params: z
        .any()
        .meta({
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(CoreSearchSearchResultSchema, z.object({ status: z.int32().exactOptional() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
