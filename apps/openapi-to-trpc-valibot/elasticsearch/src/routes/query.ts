import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EsqlListQueriesBodySchema,
  EsqlTypesAsyncEsqlResultSchema,
  EsqlTypesDatasetMappingSchema,
  EsqlTypesESQLDataSourceSchema,
  EsqlTypesESQLDatasetSchema,
  EsqlTypesESQLParamsSchema,
  EsqlTypesESQLViewSchema,
  EsqlTypesEsqlFormatSchema,
  EsqlTypesEsqlQuerySettingsSchema,
  EsqlTypesEsqlResultSchema,
  EsqlTypesTableValuesContainerSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNodeIdSchema,
  TypesQueryDslQueryContainerSchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQueryAsync: t.procedure
    .input(
      v.object({
        allow_partial_results: v.optional(v.boolean(), true),
        delimiter: v.optional(v.string(), ','),
        drop_null_columns: v.optional(v.boolean(), false),
        format: v.optional(EsqlTypesEsqlFormatSchema),
        columnar: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
            ),
          ),
        ),
        time_zone: v.optional(
          v.pipe(v.string(), v.description('Sets the default timezone of the query.')),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Returns results (especially dates) formatted per the conventions of the locale.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            EsqlTypesESQLParamsSchema,
            v.description(
              'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
            ),
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description(
            'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          ),
        ),
        tables: v.optional(
          v.pipe(
            v.record(v.string(), v.record(v.string(), EsqlTypesTableValuesContainerSchema)),
            v.description(
              'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
            ),
          ),
        ),
        include_ccs_metadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          ),
        ),
        include_execution_metadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          ),
        ),
        wait_for_completion_timeout: v.pipe(
          v.optional(TypesDurationSchema, '1s'),
          v.description(
            'The period to wait for the request to finish.\nBy default, the request waits for 1 second for the query results.\nIf the query completes during this period, results are returned\nOtherwise, a query ID is returned that can later be used to retrieve the results.',
          ),
        ),
        keep_alive: v.pipe(
          v.optional(TypesDurationSchema, '5d'),
          v.description(
            'The period for which the query and its results are stored in the cluster.\nThe default period is five days.\nWhen this period expires, the query and its results are deleted, even if the query is still ongoing.\nIf the `keep_on_completion` parameter is false, Elasticsearch only stores async queries that do not complete within the period set by the `wait_for_completion_timeout` parameter, regardless of this value.',
          ),
        ),
        keep_on_completion: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether the query and its results are stored in the cluster.\nIf false, the query and its results are stored in the cluster only if the request does not complete during the period set by the `wait_for_completion_timeout` parameter.',
          ),
        ),
        settings: v.optional(
          v.pipe(
            EsqlTypesEsqlQuerySettingsSchema,
            v.description(
              'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
            ),
          ),
        ),
      }),
    )
    .output(EsqlTypesAsyncEsqlResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryAsyncId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        drop_null_columns: v.optional(v.boolean(), false),
        format: v.optional(EsqlTypesEsqlFormatSchema),
        keep_alive: v.optional(TypesDurationSchema),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(EsqlTypesAsyncEsqlResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryAsyncId: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAsyncIdStop: t.procedure
    .input(v.object({ id: TypesIdSchema, drop_null_columns: v.optional(v.boolean(), false) }))
    .output(EsqlTypesAsyncEsqlResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDataSourceName: t.procedure
    .input(
      v.object({ name: TypesNamesSchema, master_timeout: v.optional(TypesDurationSchema, '30s') }),
    )
    .output(
      v.object({
        data_sources: v.pipe(
          v.array(EsqlTypesESQLDataSourceSchema),
          v.description(
            "The matching data sources.\nCredential values in each data source's settings are redacted as `::es_redacted::` in the response.",
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryDataSourceName: t.procedure
    .input(
      v.object({
        name: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        type: v.pipe(
          v.string(),
          v.description(
            'The data source type. Currently, `s3` is supported.\nThe value must be lowercase and contain no whitespace.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A free-text description of the data source.')),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Type-specific connection and authentication settings.\nFor `s3`, connection settings include `region` and `endpoint`. Authentication settings\ninclude `auth` and the credentials required by the selected authentication method.',
            ),
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryDataSourceName: t.procedure
    .input(
      v.object({
        name: TypesNamesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDatasetName: t.procedure
    .input(
      v.object({ name: TypesNamesSchema, master_timeout: v.optional(TypesDurationSchema, '30s') }),
    )
    .output(
      v.object({
        datasets: v.pipe(
          v.array(EsqlTypesESQLDatasetSchema),
          v.description('The matching datasets.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryDatasetName: t.procedure
    .input(
      v.object({
        name: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        data_source: v.pipe(
          TypesNameSchema,
          v.description(
            'The name of the referenced data source. The data source must already exist.',
          ),
        ),
        resource: v.pipe(
          v.string(),
          v.description(
            'The URI that identifies the data to read, resolved against the referenced data source.\nIt can include glob patterns. For example, a recursive pattern can match\nall Parquet files under the `s3://logs-bucket/access` prefix.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A free-text description of the dataset.')),
        ),
        mappings: v.optional(
          v.pipe(
            EsqlTypesDatasetMappingSchema,
            v.description('User-declared mapping on the dataset definition'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Format and parsing-specific settings that configure how the resource is read.\nCommon keys include `format`, which explicitly selects a registered format, and\n`partition_detection`, which accepts `auto`, `hive`, `template`, or `none`. Additional\nkeys depend on the format reader. Compression can be inferred from the resource URI.',
            ),
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryDatasetName: t.procedure
    .input(
      v.object({
        name: TypesNamesSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryViewName: t.procedure
    .input(v.object({ name: TypesIdsSchema }))
    .output(v.object({ views: v.array(EsqlTypesESQLViewSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryViewName: t.procedure
    .input(
      v.object({
        name: TypesIdSchema,
        validate: v.optional(v.boolean(), false),
        query: v.pipe(
          v.string(),
          v.description(
            'The ES|QL query string that defines the view. A query that cannot be parsed is rejected.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A free-text description of the view.')),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryViewName: t.procedure
    .input(v.object({ name: TypesIdsSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDataSource: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(
      v.object({
        data_sources: v.pipe(
          v.array(EsqlTypesESQLDataSourceSchema),
          v.description(
            "The matching data sources.\nCredential values in each data source's settings are redacted as `::es_redacted::` in the response.",
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDataset: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(
      v.object({
        datasets: v.pipe(
          v.array(EsqlTypesESQLDatasetSchema),
          v.description('The matching datasets.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueriesId: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(
      v.object({
        id: v.number(),
        node: TypesNodeIdSchema,
        start_time_millis: v.number(),
        running_time_nanos: v.number(),
        query: v.string(),
        coordinating_node: TypesNodeIdSchema,
        data_nodes: v.array(TypesNodeIdSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryView: t.procedure
    .output(v.object({ views: v.array(EsqlTypesESQLViewSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueries: t.procedure
    .output(v.object({ queries: v.record(v.string(), EsqlListQueriesBodySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuery: t.procedure
    .input(
      v.object({
        format: v.optional(EsqlTypesEsqlFormatSchema),
        delimiter: v.optional(v.string(), ','),
        drop_null_columns: v.optional(v.boolean(), false),
        allow_partial_results: v.optional(v.boolean(), true),
        columnar: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description(
              'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
            ),
          ),
        ),
        time_zone: v.optional(
          v.pipe(v.string(), v.description('Sets the default timezone of the query.')),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Returns results (especially dates) formatted per the conventions of the locale.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            EsqlTypesESQLParamsSchema,
            v.description(
              'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
            ),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
            ),
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description(
            'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          ),
        ),
        tables: v.optional(
          v.pipe(
            v.record(v.string(), v.record(v.string(), EsqlTypesTableValuesContainerSchema)),
            v.description(
              'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
            ),
          ),
        ),
        include_ccs_metadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          ),
        ),
        include_execution_metadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          ),
        ),
        settings: v.optional(
          v.pipe(
            EsqlTypesEsqlQuerySettingsSchema,
            v.description(
              'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
            ),
          ),
        ),
      }),
    )
    .output(EsqlTypesEsqlResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
