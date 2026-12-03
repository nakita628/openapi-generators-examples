import { os } from '@orpc/server'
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
    v.object({
      id: TypesIdSchema,
      keep_alive: v.optional(TypesDurationSchema),
      typed_keys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      wait_for_completion_timeout: v.optional(TypesDurationSchema),
      return_intermediate_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: TypesIdSchema }))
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
    v.object({ id: TypesIdSchema, keep_alive: v.optional(v.optional(TypesDurationSchema, '5d')) }),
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
    v.object({
      wait_for_completion_timeout: v.optional(v.optional(TypesDurationSchema, '1s')),
      keep_alive: v.optional(v.optional(TypesDurationSchema, '5d')),
      keep_on_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      docvalue_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_throttled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      lenient: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      preference: v.optional(v.optional(v.string(), 'random')),
      request_cache: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      stats: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      timeout: v.optional(TypesDurationSchema),
      track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema),
      track_scores: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      typed_keys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
