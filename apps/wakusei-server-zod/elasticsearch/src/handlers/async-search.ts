import { os } from '@orpc/server'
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

export const getAsyncSearchId = os
  .route({
    method: 'GET',
    path: '/_async_search/{id}',
    tags: ['search'],
    summary: 'Get async search results',
    description:
      'Retrieve the results of a previously submitted asynchronous search request.\nIf the Elasticsearch security features are enabled, access to the results of a specific async search is restricted to the user or API key that submitted it.',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      keep_alive: TypesDurationSchema.exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      wait_for_completion_timeout: TypesDurationSchema.exactOptional(),
      return_intermediate_results: z.stringbool().exactOptional(),
    }),
  )
  .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAsyncSearchId = os
  .route({
    method: 'DELETE',
    path: '/_async_search/{id}',
    tags: ['search'],
    summary: 'Delete an async search',
    description:
      'If the asynchronous search is still running, it is cancelled.\nOtherwise, the saved search results are deleted.\nIf the Elasticsearch security features are enabled, the deletion of a specific async search is restricted to: the authenticated user that submitted the original search request; users that have the `cancel_task` cluster privilege.\n\n## Required authorization\n\n* Cluster privileges: `cancel_task`\n',
  })
  .input(z.object({ id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAsyncSearchStatusId = os
  .route({
    method: 'GET',
    path: '/_async_search/status/{id}',
    tags: ['search'],
    summary: 'Get the async search status',
    description:
      'Get the status of a previously submitted async search request given its identifier, without retrieving search results.\nIf the Elasticsearch security features are enabled, the access to the status of a specific async search is restricted to:\n\n* The user or API key that submitted the original async search request.\n* Users that have the `monitor` cluster privilege or greater privileges.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({ id: TypesIdSchema, keep_alive: TypesDurationSchema.default('5d').exactOptional() }),
  )
  .output(AsyncSearchStatusStatusResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAsyncSearch = os
  .route({
    method: 'POST',
    path: '/_async_search',
    tags: ['search'],
    summary: 'Run an async search',
    description:
      'When the primary sort of the results is an indexed field, shards get sorted based on minimum and maximum value that they hold for that field. Partial results become available following the sort criteria that was requested.\n\nWarning: Asynchronous search does not support scroll or search requests that include only the suggest section.\n\nBy default, Elasticsearch does not allow you to store an async search response larger than 10Mb and an attempt to do this results in an error.\nThe maximum allowed size for a stored async search response can be set by changing the `search.max_async_search_response_size` cluster level setting.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      wait_for_completion_timeout: TypesDurationSchema.default('1s').exactOptional(),
      keep_alive: TypesDurationSchema.default('5d').exactOptional(),
      keep_on_completion: z.stringbool().default(false).exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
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
        .default(5)
        .exactOptional(),
      ccs_minimize_roundtrips: z.stringbool().default(false).exactOptional(),
      default_operator: TypesQueryDslOperatorSchema.default('or').exactOptional(),
      df: z.string().exactOptional(),
      docvalue_fields: TypesFieldsSchema.exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      explain: z.stringbool().exactOptional(),
      ignore_throttled: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      lenient: z.stringbool().exactOptional(),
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
      preference: z.string().default('random').exactOptional(),
      request_cache: z.stringbool().default(true).exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      search_type: TypesSearchTypeSchema.exactOptional(),
      stats: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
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
        .exactOptional(),
      timeout: TypesDurationSchema.exactOptional(),
      track_total_hits: GlobalSearchTypesTrackHitsSchema.exactOptional(),
      track_scores: z.stringbool().exactOptional(),
      typed_keys: z.stringbool().exactOptional(),
      rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
      version: z.stringbool().exactOptional(),
      _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
      _source_excludes: TypesFieldsSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
