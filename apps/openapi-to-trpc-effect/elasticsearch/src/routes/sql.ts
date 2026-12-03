import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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

const t = initTRPC.create()

export const sqlRouter = t.router({
  postSqlClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cursor: Schema.String.annotate({ description: 'Cursor to clear.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ succeeded: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSqlAsyncDeleteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlAsyncId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          delimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(','))),
          format: Schema.optionalKey(Schema.String),
          keep_alive: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('5d'))),
          wait_for_completion_timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema.annotate({
            description:
              'Identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
          }),
          is_running: Schema.Boolean.annotate({
            description:
              'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
          }),
          is_partial: Schema.Boolean.annotate({
            description:
              'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
          }),
          columns: Schema.optionalKey(
            Schema.Array(SqlTypesColumnSchema).annotate({
              description: 'Column headings for the search results. Each object is a column.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
            }),
          ),
          rows: Schema.Array(SqlTypesRowSchema).annotate({
            description: 'The values for the search results.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlAsyncStatusId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration_time_in_millis: TypesEpochTimeUnitMillisSchema.annotate({
            description:
              'The timestamp, in milliseconds since the Unix epoch, when Elasticsearch will delete the search and its results, even if the search is still running.',
          }),
          id: Schema.String.annotate({ description: 'The identifier for the search.' }),
          is_running: Schema.Boolean.annotate({
            description:
              'If `true`, the search is still running.\nIf `false`, the search has finished.',
          }),
          is_partial: Schema.Boolean.annotate({
            description:
              'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.',
          }),
          start_time_in_millis: TypesEpochTimeUnitMillisSchema.annotate({
            description:
              'The timestamp, in milliseconds since the Unix epoch, when the search started.\nThe API returns this property only for running searches.',
          }),
          completion_status: Schema.optionalKey(
            TypesUintSchema.annotate({
              description:
                'The HTTP status code for the search.\nThe API returns this property only for completed searches.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSql: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(SqlQuerySqlFormatSchema),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
          }),
          catalog: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
            }),
          ),
          columnar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
              },
            },
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
            }),
          ),
          fetch_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))).annotate(
            { description: 'The maximum number of rows (or entries) to return in one response.' },
          ),
          field_multi_value_leniency: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
          }),
          filter: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description: 'The Elasticsearch query DSL for additional filtering.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
          index_using_frozen: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the search can run on frozen indices.' }),
          keep_alive: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('5d')),
          ).annotate({
            description: 'The retention period for an async or saved synchronous search.',
          }),
          keep_on_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
          }),
          page_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('45s')),
          ).annotate({
            description:
              'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
          }),
          params: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'The values for parameters in the query.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The SQL query to run.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
              },
            }),
          ),
          request_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('90s')),
          ).annotate({ description: 'The timeout before the request fails.' }),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
            }),
          ),
          time_zone: TypesTimeZoneSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Z')),
          ).annotate({
            description: 'The ISO-8601 time zone ID for the search.',
            jsonSchemaExternalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
          wait_for_completion_timeout: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          columns: Schema.optionalKey(
            Schema.Array(SqlTypesColumnSchema).annotate({
              description: 'Column headings for the search results. Each object is a column.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
            }),
          ),
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
            }),
          ),
          is_running: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
            }),
          ),
          is_partial: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
            }),
          ),
          rows: Schema.Array(SqlTypesRowSchema).annotate({
            description: 'The values for the search results.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSql: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(SqlQuerySqlFormatSchema),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
          }),
          catalog: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
            }),
          ),
          columnar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
              },
            },
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
            }),
          ),
          fetch_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))).annotate(
            { description: 'The maximum number of rows (or entries) to return in one response.' },
          ),
          field_multi_value_leniency: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
          }),
          filter: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description: 'The Elasticsearch query DSL for additional filtering.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
          index_using_frozen: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If `true`, the search can run on frozen indices.' }),
          keep_alive: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('5d')),
          ).annotate({
            description: 'The retention period for an async or saved synchronous search.',
          }),
          keep_on_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
          }),
          page_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('45s')),
          ).annotate({
            description:
              'The minimum retention period for the scroll cursor.\nAfter this time period, a pagination request might fail because the scroll cursor is no longer available.\nSubsequent scroll requests prolong the lifetime of the scroll cursor by the duration of `page_timeout` in the scroll request.',
          }),
          params: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'The values for parameters in the query.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The SQL query to run.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec',
              },
            }),
          ),
          request_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('90s')),
          ).annotate({ description: 'The timeout before the request fails.' }),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields for the search request.\nThese fields take precedence over mapped fields with the same name.',
            }),
          ),
          time_zone: TypesTimeZoneSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Z')),
          ).annotate({
            description: 'The ISO-8601 time zone ID for the search.',
            jsonSchemaExternalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
          wait_for_completion_timeout: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                "The period to wait for complete results.\nIt defaults to no timeout, meaning the request waits for complete search results.\nIf the search doesn't finish within this period, the search becomes async.\n\nTo save a synchronous search, you must specify this parameter and the `keep_on_completion` parameter.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          columns: Schema.optionalKey(
            Schema.Array(SqlTypesColumnSchema).annotate({
              description: 'Column headings for the search results. Each object is a column.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor for the next set of paginated results.\nFor CSV, TSV, and TXT responses, this value is returned in the `Cursor` HTTP header.',
            }),
          ),
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The identifier for the search.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-ID` HTTP header.',
            }),
          ),
          is_running: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the search is still running.\nIf `false`, the search has finished.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
            }),
          ),
          is_partial: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the response does not contain complete search results.\nIf `is_partial` is `true` and `is_running` is `true`, the search is still running.\nIf `is_partial` is `true` but `is_running` is `false`, the results are partial due to a failure or timeout.\nThis value is returned only for async and saved synchronous searches.\nFor CSV, TSV, and TXT responses, this value is returned in the `Async-partial` HTTP header.',
            }),
          ),
          rows: Schema.Array(SqlTypesRowSchema).annotate({
            description: 'The values for the search results.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlTranslate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fetch_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))).annotate(
            { description: 'The maximum number of rows (or entries) to return in one response.' },
          ),
          filter: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description: 'The Elasticsearch query DSL for additional filtering.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
          query: Schema.String.annotate({ description: 'The SQL query to run.' }),
          time_zone: TypesTimeZoneSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Z')),
          ).annotate({
            description: 'The ISO-8601 time zone ID for the search.',
            jsonSchemaExternalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema),
          ),
          size: Schema.optionalKey(Schema.Number),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigSchema),
          fields: Schema.optionalKey(Schema.Array(TypesQueryDslFieldAndFormatSchema)),
          query: Schema.optionalKey(TypesQueryDslQueryContainerSchema),
          sort: Schema.optionalKey(TypesSortSchema),
          track_total_hits: Schema.optionalKey(GlobalSearchTypesTrackHitsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlTranslate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fetch_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))).annotate(
            { description: 'The maximum number of rows (or entries) to return in one response.' },
          ),
          filter: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description: 'The Elasticsearch query DSL for additional filtering.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-filtering',
            },
          }),
          query: Schema.String.annotate({ description: 'The SQL query to run.' }),
          time_zone: TypesTimeZoneSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Z')),
          ).annotate({
            description: 'The ISO-8601 time zone ID for the search.',
            jsonSchemaExternalDocs: {
              url: 'https://docs.oracle.com/javase/8/docs/api/java/time/ZoneId.html',
            },
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema),
          ),
          size: Schema.optionalKey(Schema.Number),
          _source: Schema.optionalKey(GlobalSearchTypesSourceConfigSchema),
          fields: Schema.optionalKey(Schema.Array(TypesQueryDslFieldAndFormatSchema)),
          query: Schema.optionalKey(TypesQueryDslQueryContainerSchema),
          sort: Schema.optionalKey(TypesSortSchema),
          track_total_hits: Schema.optionalKey(GlobalSearchTypesTrackHitsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
