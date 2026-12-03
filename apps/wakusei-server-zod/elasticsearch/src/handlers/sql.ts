import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ cursor: z.string().meta({ description: 'Cursor to clear.' }) }))
  .output(z.object({ succeeded: z.boolean() }))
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
  .input(z.object({ id: TypesIdSchema }))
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
    z.object({
      id: TypesIdSchema,
      delimiter: z.string().default(',').exactOptional(),
      format: z.string().exactOptional(),
      keep_alive: TypesDurationSchema.default('5d').exactOptional(),
      wait_for_completion_timeout: TypesDurationSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      id: TypesIdSchema.meta({
        description:
          'Identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
      }),
      is_running: z
        .boolean()
        .meta({
          description:
            'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
        }),
      is_partial: z
        .boolean()
        .meta({
          description:
            'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
        }),
      columns: z
        .array(SqlTypesColumnSchema)
        .meta({ description: 'Column headings for the search results. Each object is a column.' })
        .exactOptional(),
      cursor: z
        .string()
        .meta({
          description:
            'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
        })
        .exactOptional(),
      rows: z.array(SqlTypesRowSchema).meta({ description: 'The values for the search results.' }),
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
  .input(z.object({ id: TypesIdSchema }))
  .output(
    z.object({
      expiration_time_in_millis: TypesEpochTimeUnitMillisSchema.meta({
        description:
          'The timestamp, in milliseconds since the Unix epoch, when Elasticsearch will delete the search and its results, even if the search is still running.',
      }),
      id: z.string().meta({ description: 'The identifier for the search.' }),
      is_running: z
        .boolean()
        .meta({
          description:
            'If `true`, the search is still running.\nIf `false`, the search has finished.',
        }),
      is_partial: z
        .boolean()
        .meta({
          description:
            'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.',
        }),
      start_time_in_millis: TypesEpochTimeUnitMillisSchema.meta({
        description:
          'The timestamp, in milliseconds since the Unix epoch, when the search started.\nThe API returns this property only for running searches.',
      }),
      completion_status: TypesUintSchema.meta({
        description:
          'The HTTP status code for the search.\nThe API returns this property only for completed searches.',
      }).exactOptional(),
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
    z.object({
      format: SqlQuerySqlFormatSchema.exactOptional(),
      allow_partial_search_results: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
        })
        .exactOptional(),
      catalog: z
        .string()
        .meta({
          description:
            'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
        })
        .exactOptional(),
      columnar: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
          },
        })
        .exactOptional(),
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
        })
        .exactOptional(),
      fetch_size: z
        .number()
        .default(1000)
        .meta({ description: 'The maximum number of rows (or entries) to return in one response.' })
        .exactOptional(),
      field_multi_value_leniency: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
        })
        .exactOptional(),
      filter: TypesQueryDslQueryContainerSchema.default('none')
        .meta({
          description: 'The Elasticsearch query DSL for additional filtering.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
          },
        })
        .exactOptional(),
      index_using_frozen: z
        .boolean()
        .default(false)
        .meta({ description: 'If `true`, the search can run on frozen indices.' })
        .exactOptional(),
      keep_alive: TypesDurationSchema.default('5d')
        .meta({ description: 'The retention period for an async or saved synchronous search.' })
        .exactOptional(),
      keep_on_completion: z
        .boolean()
        .default(false)
        .meta({
          description:
            "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
        })
        .exactOptional(),
      page_timeout: TypesDurationSchema.default('45s')
        .meta({
          description:
            'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
        })
        .exactOptional(),
      params: z
        .array(z.object({}))
        .meta({ description: 'The values for parameters in the query.' })
        .exactOptional(),
      query: z
        .string()
        .meta({
          description: 'The SQL query to run.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
          },
        })
        .exactOptional(),
      request_timeout: TypesDurationSchema.default('90s')
        .meta({ description: 'The timeout before the request fails.' })
        .exactOptional(),
      runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
        description:
          'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
      }).exactOptional(),
      time_zone: TypesTimeZoneSchema.default('Z')
        .meta({
          description: 'The ISO-8601 time zone ID for the search.',
          externalDocs: { url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html' },
        })
        .exactOptional(),
      wait_for_completion_timeout: TypesDurationSchema.meta({
        description:
          "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
      }).exactOptional(),
    }),
  )
  .output(
    z.object({
      columns: z
        .array(SqlTypesColumnSchema)
        .meta({ description: 'Column headings for the search results. Each object is a column.' })
        .exactOptional(),
      cursor: z
        .string()
        .meta({
          description:
            'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
        })
        .exactOptional(),
      id: TypesIdSchema.meta({
        description:
          'The identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
      }).exactOptional(),
      is_running: z
        .boolean()
        .meta({
          description:
            'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
        })
        .exactOptional(),
      is_partial: z
        .boolean()
        .meta({
          description:
            'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
        })
        .exactOptional(),
      rows: z.array(SqlTypesRowSchema).meta({ description: 'The values for the search results.' }),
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
    z.object({
      format: SqlQuerySqlFormatSchema.exactOptional(),
      allow_partial_search_results: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
        })
        .exactOptional(),
      catalog: z
        .string()
        .meta({
          description:
            'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
        })
        .exactOptional(),
      columnar: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
          },
        })
        .exactOptional(),
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
        })
        .exactOptional(),
      fetch_size: z
        .number()
        .default(1000)
        .meta({ description: 'The maximum number of rows (or entries) to return in one response.' })
        .exactOptional(),
      field_multi_value_leniency: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
        })
        .exactOptional(),
      filter: TypesQueryDslQueryContainerSchema.default('none')
        .meta({
          description: 'The Elasticsearch query DSL for additional filtering.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
          },
        })
        .exactOptional(),
      index_using_frozen: z
        .boolean()
        .default(false)
        .meta({ description: 'If `true`, the search can run on frozen indices.' })
        .exactOptional(),
      keep_alive: TypesDurationSchema.default('5d')
        .meta({ description: 'The retention period for an async or saved synchronous search.' })
        .exactOptional(),
      keep_on_completion: z
        .boolean()
        .default(false)
        .meta({
          description:
            "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
        })
        .exactOptional(),
      page_timeout: TypesDurationSchema.default('45s')
        .meta({
          description:
            'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
        })
        .exactOptional(),
      params: z
        .array(z.object({}))
        .meta({ description: 'The values for parameters in the query.' })
        .exactOptional(),
      query: z
        .string()
        .meta({
          description: 'The SQL query to run.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
          },
        })
        .exactOptional(),
      request_timeout: TypesDurationSchema.default('90s')
        .meta({ description: 'The timeout before the request fails.' })
        .exactOptional(),
      runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
        description:
          'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
      }).exactOptional(),
      time_zone: TypesTimeZoneSchema.default('Z')
        .meta({
          description: 'The ISO-8601 time zone ID for the search.',
          externalDocs: { url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html' },
        })
        .exactOptional(),
      wait_for_completion_timeout: TypesDurationSchema.meta({
        description:
          "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
      }).exactOptional(),
    }),
  )
  .output(
    z.object({
      columns: z
        .array(SqlTypesColumnSchema)
        .meta({ description: 'Column headings for the search results. Each object is a column.' })
        .exactOptional(),
      cursor: z
        .string()
        .meta({
          description:
            'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
        })
        .exactOptional(),
      id: TypesIdSchema.meta({
        description:
          'The identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
      }).exactOptional(),
      is_running: z
        .boolean()
        .meta({
          description:
            'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
        })
        .exactOptional(),
      is_partial: z
        .boolean()
        .meta({
          description:
            'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
        })
        .exactOptional(),
      rows: z.array(SqlTypesRowSchema).meta({ description: 'The values for the search results.' }),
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
    z.object({
      fetch_size: z
        .number()
        .default(1000)
        .meta({ description: 'The maximum number of rows (or entries) to return in one response.' })
        .exactOptional(),
      filter: TypesQueryDslQueryContainerSchema.default('none')
        .meta({
          description: 'The Elasticsearch query DSL for additional filtering.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
          },
        })
        .exactOptional(),
      query: z.string().meta({ description: 'The SQL query to run.' }),
      time_zone: TypesTimeZoneSchema.default('Z')
        .meta({
          description: 'The ISO-8601 time zone ID for the search.',
          externalDocs: { url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html' },
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      aggregations: z
        .record(z.string(), TypesAggregationsAggregationContainerSchema)
        .exactOptional(),
      size: z.number().exactOptional(),
      _source: GlobalSearchTypesSourceConfigSchema.exactOptional(),
      fields: z.array(TypesQueryDslFieldAndFormatSchema).exactOptional(),
      query: TypesQueryDslQueryContainerSchema.exactOptional(),
      sort: TypesSortSchema.exactOptional(),
      track_total_hits: GlobalSearchTypesTrackHitsSchema.exactOptional(),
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
    z.object({
      fetch_size: z
        .number()
        .default(1000)
        .meta({ description: 'The maximum number of rows (or entries) to return in one response.' })
        .exactOptional(),
      filter: TypesQueryDslQueryContainerSchema.default('none')
        .meta({
          description: 'The Elasticsearch query DSL for additional filtering.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
          },
        })
        .exactOptional(),
      query: z.string().meta({ description: 'The SQL query to run.' }),
      time_zone: TypesTimeZoneSchema.default('Z')
        .meta({
          description: 'The ISO-8601 time zone ID for the search.',
          externalDocs: { url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html' },
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      aggregations: z
        .record(z.string(), TypesAggregationsAggregationContainerSchema)
        .exactOptional(),
      size: z.number().exactOptional(),
      _source: GlobalSearchTypesSourceConfigSchema.exactOptional(),
      fields: z.array(TypesQueryDslFieldAndFormatSchema).exactOptional(),
      query: TypesQueryDslQueryContainerSchema.exactOptional(),
      sort: TypesSortSchema.exactOptional(),
      track_total_hits: GlobalSearchTypesTrackHitsSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
