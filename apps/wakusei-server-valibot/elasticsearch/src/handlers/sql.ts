import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ cursor: v.pipe(v.string(), v.description('Cursor to clear.')) }))
  .output(v.object({ succeeded: v.boolean() }))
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
  .input(v.object({ id: TypesIdSchema }))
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
    v.object({
      id: TypesIdSchema,
      delimiter: v.optional(v.optional(v.string(), ',')),
      format: v.optional(v.string()),
      keep_alive: v.optional(v.optional(TypesDurationSchema, '5d')),
      wait_for_completion_timeout: v.optional(TypesDurationSchema),
    }),
  )
  .output(
    v.object({
      id: v.pipe(
        TypesIdSchema,
        v.description(
          'Identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
        ),
      ),
      is_running: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
        ),
      ),
      is_partial: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
        ),
      ),
      columns: v.optional(
        v.pipe(
          v.array(SqlTypesColumnSchema),
          v.description('Column headings for the search results. Each object is a column.'),
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
          ),
        ),
      ),
      rows: v.pipe(v.array(SqlTypesRowSchema), v.description('The values for the search results.')),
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
  .input(v.object({ id: TypesIdSchema }))
  .output(
    v.object({
      expiration_time_in_millis: v.pipe(
        TypesEpochTimeUnitMillisSchema,
        v.description(
          'The timestamp, in milliseconds since the Unix epoch, when Elasticsearch will delete the search and its results, even if the search is still running.',
        ),
      ),
      id: v.pipe(v.string(), v.description('The identifier for the search.')),
      is_running: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, the search is still running.\nIf `false`, the search has finished.',
        ),
      ),
      is_partial: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.',
        ),
      ),
      start_time_in_millis: v.pipe(
        TypesEpochTimeUnitMillisSchema,
        v.description(
          'The timestamp, in milliseconds since the Unix epoch, when the search started.\nThe API returns this property only for running searches.',
        ),
      ),
      completion_status: v.optional(
        v.pipe(
          TypesUintSchema,
          v.description(
            'The HTTP status code for the search.\nThe API returns this property only for completed searches.',
          ),
        ),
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
    v.object({
      format: v.optional(SqlQuerySqlFormatSchema),
      allow_partial_search_results: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
          ),
        ),
      ),
      catalog: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
          ),
        ),
      ),
      columnar: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
            },
          }),
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
          ),
        ),
      ),
      fetch_size: v.optional(
        v.pipe(
          v.optional(v.number(), 1000),
          v.description('The maximum number of rows (or entries) to return in one response.'),
        ),
      ),
      field_multi_value_leniency: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.optional(TypesQueryDslQueryContainerSchema, 'none'),
          v.description('The Elasticsearch query DSL for additional filtering.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
        ),
      ),
      index_using_frozen: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the search can run on frozen indices.'),
        ),
      ),
      keep_alive: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '5d'),
          v.description('The retention period for an async or saved synchronous search.'),
        ),
      ),
      keep_on_completion: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
          ),
        ),
      ),
      page_timeout: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '45s'),
          v.description(
            'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
          ),
        ),
      ),
      params: v.optional(
        v.pipe(v.array(v.object({})), v.description('The values for parameters in the query.')),
      ),
      query: v.optional(
        v.pipe(
          v.string(),
          v.description('The SQL query to run.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
            },
          }),
        ),
      ),
      request_timeout: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '90s'),
          v.description('The timeout before the request fails.'),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
          ),
        ),
      ),
      time_zone: v.optional(
        v.pipe(
          v.optional(TypesTimeZoneSchema, 'Z'),
          v.description('The ISO-8601 time zone ID for the search.'),
          v.metadata({
            externalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
        ),
      ),
      wait_for_completion_timeout: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      columns: v.optional(
        v.pipe(
          v.array(SqlTypesColumnSchema),
          v.description('Column headings for the search results. Each object is a column.'),
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          TypesIdSchema,
          v.description(
            'The identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
          ),
        ),
      ),
      is_running: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
          ),
        ),
      ),
      is_partial: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
          ),
        ),
      ),
      rows: v.pipe(v.array(SqlTypesRowSchema), v.description('The values for the search results.')),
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
    v.object({
      format: v.optional(SqlQuerySqlFormatSchema),
      allow_partial_search_results: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
          ),
        ),
      ),
      catalog: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
          ),
        ),
      ),
      columnar: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
            },
          }),
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
          ),
        ),
      ),
      fetch_size: v.optional(
        v.pipe(
          v.optional(v.number(), 1000),
          v.description('The maximum number of rows (or entries) to return in one response.'),
        ),
      ),
      field_multi_value_leniency: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.optional(TypesQueryDslQueryContainerSchema, 'none'),
          v.description('The Elasticsearch query DSL for additional filtering.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
        ),
      ),
      index_using_frozen: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the search can run on frozen indices.'),
        ),
      ),
      keep_alive: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '5d'),
          v.description('The retention period for an async or saved synchronous search.'),
        ),
      ),
      keep_on_completion: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
          ),
        ),
      ),
      page_timeout: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '45s'),
          v.description(
            'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
          ),
        ),
      ),
      params: v.optional(
        v.pipe(v.array(v.object({})), v.description('The values for parameters in the query.')),
      ),
      query: v.optional(
        v.pipe(
          v.string(),
          v.description('The SQL query to run.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
            },
          }),
        ),
      ),
      request_timeout: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '90s'),
          v.description('The timeout before the request fails.'),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
          ),
        ),
      ),
      time_zone: v.optional(
        v.pipe(
          v.optional(TypesTimeZoneSchema, 'Z'),
          v.description('The ISO-8601 time zone ID for the search.'),
          v.metadata({
            externalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
        ),
      ),
      wait_for_completion_timeout: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      columns: v.optional(
        v.pipe(
          v.array(SqlTypesColumnSchema),
          v.description('Column headings for the search results. Each object is a column.'),
        ),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          TypesIdSchema,
          v.description(
            'The identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
          ),
        ),
      ),
      is_running: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
          ),
        ),
      ),
      is_partial: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
          ),
        ),
      ),
      rows: v.pipe(v.array(SqlTypesRowSchema), v.description('The values for the search results.')),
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
    v.object({
      fetch_size: v.pipe(
        v.optional(v.number(), 1000),
        v.description('The maximum number of rows (or entries) to return in one response.'),
      ),
      filter: v.pipe(
        v.optional(TypesQueryDslQueryContainerSchema, 'none'),
        v.description('The Elasticsearch query DSL for additional filtering.'),
        v.metadata({
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
          },
        }),
      ),
      query: v.pipe(v.string(), v.description('The SQL query to run.')),
      time_zone: v.pipe(
        v.optional(TypesTimeZoneSchema, 'Z'),
        v.description('The ISO-8601 time zone ID for the search.'),
        v.metadata({
          externalDocs: { url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html' },
        }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        aggregations: v.record(v.string(), TypesAggregationsAggregationContainerSchema),
        size: v.number(),
        _source: GlobalSearchTypesSourceConfigSchema,
        fields: v.array(TypesQueryDslFieldAndFormatSchema),
        query: TypesQueryDslQueryContainerSchema,
        sort: TypesSortSchema,
        track_total_hits: GlobalSearchTypesTrackHitsSchema,
      }),
    ),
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
    v.object({
      fetch_size: v.pipe(
        v.optional(v.number(), 1000),
        v.description('The maximum number of rows (or entries) to return in one response.'),
      ),
      filter: v.pipe(
        v.optional(TypesQueryDslQueryContainerSchema, 'none'),
        v.description('The Elasticsearch query DSL for additional filtering.'),
        v.metadata({
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
          },
        }),
      ),
      query: v.pipe(v.string(), v.description('The SQL query to run.')),
      time_zone: v.pipe(
        v.optional(TypesTimeZoneSchema, 'Z'),
        v.description('The ISO-8601 time zone ID for the search.'),
        v.metadata({
          externalDocs: { url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html' },
        }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        aggregations: v.record(v.string(), TypesAggregationsAggregationContainerSchema),
        size: v.number(),
        _source: GlobalSearchTypesSourceConfigSchema,
        fields: v.array(TypesQueryDslFieldAndFormatSchema),
        query: TypesQueryDslQueryContainerSchema,
        sort: TypesSortSchema,
        track_total_hits: GlobalSearchTypesTrackHitsSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
