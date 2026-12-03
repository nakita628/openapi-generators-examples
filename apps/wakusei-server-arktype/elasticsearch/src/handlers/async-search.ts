import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: TypesIdSchema,
      'keep_alive?': TypesDurationSchema,
      'typed_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'wait_for_completion_timeout?': TypesDurationSchema,
      'return_intermediate_results?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .input(type({ id: TypesIdSchema }))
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
  .input(type({ id: TypesIdSchema, 'keep_alive?': TypesDurationSchema }))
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
    type({
      'wait_for_completion_timeout?': TypesDurationSchema,
      'keep_alive?': TypesDurationSchema,
      'keep_on_completion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'request_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'routing?': TypesRoutingSchema,
      'search_type?': TypesSearchTypeSchema,
      'stats?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
      'collapse?': GlobalSearchTypesFieldCollapseSchema,
      'ext?': type({ '[string]': type({}) }).describe(
        'Configuration of search extensions defined by Elasticsearch plugins.',
      ),
      'highlight?': GlobalSearchTypesHighlightSchema,
      'indices_boost?': type(type({ '[string]': 'number' }))
        .array()
        .describe('Boosts the _score of documents from specified indices.'),
      'knn?': type(TypesKnnSearchSchema)
        .or(type(TypesKnnSearchSchema).array())
        .describe('Defines the approximate kNN search to run.'),
      'min_score?': type('number').describe(
        'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
      ),
      'post_filter?': TypesQueryDslQueryContainerSchema,
      'profile?': type('boolean'),
      'query?': TypesQueryDslQueryContainerSchema.describe(
        'Defines the search definition using the Query DSL.',
      ),
      'rescore?': type(GlobalSearchTypesRescoreSchema).or(
        type(GlobalSearchTypesRescoreSchema).array(),
      ),
      'script_fields?': type({ '[string]': TypesScriptFieldSchema }).describe(
        'Retrieve a script evaluation (based on different fields) for each hit.',
      ),
      'search_after?': TypesSortResultsSchema,
      'slice?': TypesSlicedScrollSchema,
      'fields?': type(TypesQueryDslFieldAndFormatSchema)
        .array()
        .describe(
          'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
        ),
      'suggest?': GlobalSearchTypesSuggesterSchema,
      'pit?': GlobalSearchTypesPointInTimeReferenceSchema.describe(
        'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
      ),
      'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
        'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
      ),
    }),
  )
  .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
