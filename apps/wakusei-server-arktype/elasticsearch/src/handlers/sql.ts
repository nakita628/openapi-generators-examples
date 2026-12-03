import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GlobalSearchTypesSourceConfigSchema,
  GlobalSearchTypesTrackHitsSchema,
  SqlQuerySqlFormatSchema,
  SqlTypesColumnSchema,
  SqlTypesRowSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIdSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslQueryContainerSchema,
  TypesSortSchema,
  TypesTimeZoneSchema,
  TypesUintSchema,
} from '../components'

export const postSqlClose = os
  .route({
    method: 'POST',
    path: '/_sql/close',
    tags: ['sql'],
    summary: 'Clear an SQL search cursor',
  })
  .input(type({ cursor: type('string').describe('Cursor to clear.') }))
  .output(type({ succeeded: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSqlAsyncDeleteId = os
  .route({
    method: 'DELETE',
    path: '/_sql/async/delete/{id}',
    tags: ['sql'],
    summary: 'Delete an async SQL search',
    description:
      'Delete an async SQL search or a stored synchronous SQL search.\nIf the search is still running, the API cancels it.\n\nIf the Elasticsearch security features are enabled, only the following users can use this API to delete a search:\n\n* Users with the `cancel_task` cluster privilege.\n* The user who first submitted the search.\n\n## Required authorization\n\n* Cluster privileges: `cancel_task`\n',
  })
  .input(type({ id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSqlAsyncId = os
  .route({
    method: 'GET',
    path: '/_sql/async/{id}',
    tags: ['sql'],
    summary: 'Get async SQL search results',
    description:
      'Get the current status and available results for an async SQL search or stored synchronous SQL search.\n\nIf the Elasticsearch security features are enabled, only the user who first submitted the SQL search can retrieve the search using this API.',
  })
  .input(
    type({
      id: TypesIdSchema,
      'delimiter?': type('string'),
      'format?': type('string'),
      'keep_alive?': TypesDurationSchema,
      'wait_for_completion_timeout?': TypesDurationSchema,
    }),
  )
  .output(
    type({
      id: TypesIdSchema.describe(
        'Identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
      ),
      is_running: type('boolean').describe(
        'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      ),
      is_partial: type('boolean').describe(
        'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      ),
      'columns?': type(SqlTypesColumnSchema)
        .array()
        .describe('Column headings for the search results. Each object is a column.'),
      'cursor?': type('string').describe(
        'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
      ),
      rows: type(SqlTypesRowSchema).array().describe('The values for the search results.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSqlAsyncStatusId = os
  .route({
    method: 'GET',
    path: '/_sql/async/status/{id}',
    tags: ['sql'],
    summary: 'Get the async SQL search status',
    description:
      'Get the current status of an async SQL search or a stored synchronous SQL search.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(type({ id: TypesIdSchema }))
  .output(
    type({
      expiration_time_in_millis: TypesEpochTimeUnitMillisSchema.describe(
        'The timestamp, in milliseconds since the Unix epoch, when Elasticsearch will delete the search and its results, even if the search is still running.',
      ),
      id: type('string').describe('The identifier for the search.'),
      is_running: type('boolean').describe(
        'If `true`, the search is still running.\nIf `false`, the search has finished.',
      ),
      is_partial: type('boolean').describe(
        'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.',
      ),
      start_time_in_millis: TypesEpochTimeUnitMillisSchema.describe(
        'The timestamp, in milliseconds since the Unix epoch, when the search started.\nThe API returns this property only for running searches.',
      ),
      'completion_status?': TypesUintSchema.describe(
        'The HTTP status code for the search.\nThe API returns this property only for completed searches.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSql = os
  .route({
    method: 'GET',
    path: '/_sql',
    tags: ['sql'],
    summary: 'Get SQL search results',
    description: 'Run an SQL request.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    type({
      'format?': SqlQuerySqlFormatSchema,
      'allow_partial_search_results?': type('boolean').describe(
        'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
      ),
      'catalog?': type('string').describe(
        'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
      ),
      'columnar?': type('boolean').describe(
        'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
      ),
      'cursor?': type('string').describe(
        'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
      ),
      'fetch_size?': type('number').describe(
        'The maximum number of rows (or entries) to return in one response.',
      ),
      'field_multi_value_leniency?': type('boolean').describe(
        'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
      ),
      'filter?': TypesQueryDslQueryContainerSchema.describe(
        'The Elasticsearch query DSL for additional filtering.',
      ),
      'index_using_frozen?': type('boolean').describe(
        'If `true`, the search can run on frozen indices.',
      ),
      'keep_alive?': TypesDurationSchema.describe(
        'The retention period for an async or saved synchronous search.',
      ),
      'keep_on_completion?': type('boolean').describe(
        "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
      ),
      'page_timeout?': TypesDurationSchema.describe(
        'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
      ),
      'params?': type(type({})).array().describe('The values for parameters in the query.'),
      'query?': type('string').describe('The SQL query to run.'),
      'request_timeout?': TypesDurationSchema.describe('The timeout before the request fails.'),
      'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
        'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
      ),
      'time_zone?': TypesTimeZoneSchema.describe('The ISO-8601 time zone ID for the search.'),
      'wait_for_completion_timeout?': TypesDurationSchema.describe(
        "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
      ),
    }),
  )
  .output(
    type({
      'columns?': type(SqlTypesColumnSchema)
        .array()
        .describe('Column headings for the search results. Each object is a column.'),
      'cursor?': type('string').describe(
        'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
      ),
      'id?': TypesIdSchema.describe(
        'The identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
      ),
      'is_running?': type('boolean').describe(
        'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      ),
      'is_partial?': type('boolean').describe(
        'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      ),
      rows: type(SqlTypesRowSchema).array().describe('The values for the search results.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSql = os
  .route({
    method: 'POST',
    path: '/_sql',
    tags: ['sql'],
    summary: 'Get SQL search results',
    description: 'Run an SQL request.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    type({
      'format?': SqlQuerySqlFormatSchema,
      'allow_partial_search_results?': type('boolean').describe(
        'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
      ),
      'catalog?': type('string').describe(
        'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
      ),
      'columnar?': type('boolean').describe(
        'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
      ),
      'cursor?': type('string').describe(
        'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
      ),
      'fetch_size?': type('number').describe(
        'The maximum number of rows (or entries) to return in one response.',
      ),
      'field_multi_value_leniency?': type('boolean').describe(
        'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
      ),
      'filter?': TypesQueryDslQueryContainerSchema.describe(
        'The Elasticsearch query DSL for additional filtering.',
      ),
      'index_using_frozen?': type('boolean').describe(
        'If `true`, the search can run on frozen indices.',
      ),
      'keep_alive?': TypesDurationSchema.describe(
        'The retention period for an async or saved synchronous search.',
      ),
      'keep_on_completion?': type('boolean').describe(
        "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
      ),
      'page_timeout?': TypesDurationSchema.describe(
        'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
      ),
      'params?': type(type({})).array().describe('The values for parameters in the query.'),
      'query?': type('string').describe('The SQL query to run.'),
      'request_timeout?': TypesDurationSchema.describe('The timeout before the request fails.'),
      'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
        'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
      ),
      'time_zone?': TypesTimeZoneSchema.describe('The ISO-8601 time zone ID for the search.'),
      'wait_for_completion_timeout?': TypesDurationSchema.describe(
        "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
      ),
    }),
  )
  .output(
    type({
      'columns?': type(SqlTypesColumnSchema)
        .array()
        .describe('Column headings for the search results. Each object is a column.'),
      'cursor?': type('string').describe(
        'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
      ),
      'id?': TypesIdSchema.describe(
        'The identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
      ),
      'is_running?': type('boolean').describe(
        'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      ),
      'is_partial?': type('boolean').describe(
        'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
      ),
      rows: type(SqlTypesRowSchema).array().describe('The values for the search results.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSqlTranslate = os
  .route({
    method: 'GET',
    path: '/_sql/translate',
    tags: ['sql'],
    summary: 'Translate SQL into Elasticsearch queries',
    description:
      'Translate an SQL search into a search API request containing Query DSL.\nIt accepts the same request body parameters as the SQL search API, excluding `cursor`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    type({
      'fetch_size?': type('number').describe(
        'The maximum number of rows (or entries) to return in one response.',
      ),
      'filter?': TypesQueryDslQueryContainerSchema.describe(
        'The Elasticsearch query DSL for additional filtering.',
      ),
      query: type('string').describe('The SQL query to run.'),
      'time_zone?': TypesTimeZoneSchema.describe('The ISO-8601 time zone ID for the search.'),
    }),
  )
  .output(
    type({
      'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
      'size?': 'number',
      '_source?': GlobalSearchTypesSourceConfigSchema,
      'fields?': type(TypesQueryDslFieldAndFormatSchema).array(),
      'query?': TypesQueryDslQueryContainerSchema,
      'sort?': TypesSortSchema,
      'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSqlTranslate = os
  .route({
    method: 'POST',
    path: '/_sql/translate',
    tags: ['sql'],
    summary: 'Translate SQL into Elasticsearch queries',
    description:
      'Translate an SQL search into a search API request containing Query DSL.\nIt accepts the same request body parameters as the SQL search API, excluding `cursor`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    type({
      'fetch_size?': type('number').describe(
        'The maximum number of rows (or entries) to return in one response.',
      ),
      'filter?': TypesQueryDslQueryContainerSchema.describe(
        'The Elasticsearch query DSL for additional filtering.',
      ),
      query: type('string').describe('The SQL query to run.'),
      'time_zone?': TypesTimeZoneSchema.describe('The ISO-8601 time zone ID for the search.'),
    }),
  )
  .output(
    type({
      'aggregations?': type({ '[string]': TypesAggregationsAggregationContainerSchema }),
      'size?': 'number',
      '_source?': GlobalSearchTypesSourceConfigSchema,
      'fields?': type(TypesQueryDslFieldAndFormatSchema).array(),
      'query?': TypesQueryDslQueryContainerSchema,
      'sort?': TypesSortSchema,
      'track_total_hits?': GlobalSearchTypesTrackHitsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
