import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_partial_results: z.boolean().default(true).exactOptional(),
        delimiter: z.string().default(',').exactOptional(),
        drop_null_columns: z.boolean().default(false).exactOptional(),
        format: EsqlTypesEsqlFormatSchema.exactOptional(),
        columnar: z
          .boolean()
          .meta({
            description:
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
          })
          .exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
        }).exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'Sets the default timezone of the query.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'Returns results (especially dates) formatted per the conventions of the locale.',
          })
          .exactOptional(),
        params: EsqlTypesESQLParamsSchema.meta({
          description:
            'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
        }).exactOptional(),
        profile: z
          .boolean()
          .meta({
            description:
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          }),
        tables: z
          .record(z.string(), z.record(z.string(), EsqlTypesTableValuesContainerSchema))
          .meta({
            description:
              'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
          })
          .exactOptional(),
        include_ccs_metadata: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          })
          .exactOptional(),
        include_execution_metadata: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          })
          .exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.default('1s')
          .meta({
            description:
              'The period to wait for the request to finish.\nBy default, the request waits for 1 second for the query results.\nIf the query completes during this period, results are returned\nOtherwise, a query ID is returned that can later be used to retrieve the results.',
          })
          .exactOptional(),
        keep_alive: TypesDurationSchema.default('5d')
          .meta({
            description:
              'The period for which the query and its results are stored in the cluster.\nThe default period is five days.\nWhen this period expires, the query and its results are deleted, even if the query is still ongoing.\nIf the `keep_on_completion` parameter is false, Elasticsearch only stores async queries that do not complete within the period set by the `wait_for_completion_timeout` parameter, regardless of this value.',
          })
          .exactOptional(),
        keep_on_completion: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Indicates whether the query and its results are stored in the cluster.\nIf false, the query and its results are stored in the cluster only if the request does not complete during the period set by the `wait_for_completion_timeout` parameter.',
          })
          .exactOptional(),
        settings: EsqlTypesEsqlQuerySettingsSchema.meta({
          description:
            'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
        }).exactOptional(),
      }),
    )
    .output(EsqlTypesAsyncEsqlResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryAsyncId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        drop_null_columns: z.boolean().default(false).exactOptional(),
        format: EsqlTypesEsqlFormatSchema.exactOptional(),
        keep_alive: TypesDurationSchema.exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(EsqlTypesAsyncEsqlResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryAsyncId: t.procedure
    .input(z.object({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAsyncIdStop: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        drop_null_columns: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(EsqlTypesAsyncEsqlResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDataSourceName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        data_sources: z
          .array(EsqlTypesESQLDataSourceSchema)
          .meta({
            description:
              "The matching data sources.\nCredential values in each data source's settings are redacted as `::es_redacted::` in the response.",
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryDataSourceName: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The data source type. Currently, `s3` is supported.\nThe value must be lowercase and contain no whitespace.',
          }),
        description: z
          .string()
          .meta({ description: 'A free-text description of the data source.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Type-specific connection and authentication settings.\nFor `s3`, connection settings include `region` and `endpoint`. Authentication settings\ninclude `auth` and the credentials required by the selected authentication method.',
          })
          .exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryDataSourceName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDatasetName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        datasets: z
          .array(EsqlTypesESQLDatasetSchema)
          .meta({ description: 'The matching datasets.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryDatasetName: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        data_source: TypesNameSchema.meta({
          description:
            'The name of the referenced data source. The data source must already exist.',
        }),
        resource: z
          .string()
          .meta({
            description:
              'The URI that identifies the data to read, resolved against the referenced data source.\nIt can include glob patterns. For example, a recursive pattern can match\nall Parquet files under the `s3://logs-bucket/access` prefix.',
          }),
        description: z
          .string()
          .meta({ description: 'A free-text description of the dataset.' })
          .exactOptional(),
        mappings: EsqlTypesDatasetMappingSchema.meta({
          description: 'User-declared mapping on the dataset definition',
        }).exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Format and parsing-specific settings that configure how the resource is read.\nCommon keys include `format`, which explicitly selects a registered format, and\n`partition_detection`, which accepts `auto`, `hive`, `template`, or `none`. Additional\nkeys depend on the format reader. Compression can be inferred from the resource URI.',
          })
          .exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryDatasetName: t.procedure
    .input(
      z.object({
        name: TypesNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryViewName: t.procedure
    .input(z.object({ name: TypesIdsSchema }))
    .output(z.object({ views: z.array(EsqlTypesESQLViewSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryViewName: t.procedure
    .input(
      z.object({
        name: TypesIdSchema,
        validate: z.boolean().default(false).exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'The ES|QL query string that defines the view. A query that cannot be parsed is rejected.',
          }),
        description: z
          .string()
          .meta({ description: 'A free-text description of the view.' })
          .exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryViewName: t.procedure
    .input(z.object({ name: TypesIdsSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDataSource: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(
      z.object({
        data_sources: z
          .array(EsqlTypesESQLDataSourceSchema)
          .meta({
            description:
              "The matching data sources.\nCredential values in each data source's settings are redacted as `::es_redacted::` in the response.",
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDataset: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(
      z.object({
        datasets: z
          .array(EsqlTypesESQLDatasetSchema)
          .meta({ description: 'The matching datasets.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueriesId: t.procedure
    .input(z.object({ id: TypesIdSchema }))
    .output(
      z.object({
        id: z.number(),
        node: TypesNodeIdSchema,
        start_time_millis: z.number(),
        running_time_nanos: z.number(),
        query: z.string(),
        coordinating_node: TypesNodeIdSchema,
        data_nodes: z.array(TypesNodeIdSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryView: t.procedure
    .output(z.object({ views: z.array(EsqlTypesESQLViewSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueries: t.procedure
    .output(z.object({ queries: z.record(z.string(), EsqlListQueriesBodySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuery: t.procedure
    .input(
      z.object({
        format: EsqlTypesEsqlFormatSchema.exactOptional(),
        delimiter: z.string().default(',').exactOptional(),
        drop_null_columns: z.boolean().default(false).exactOptional(),
        allow_partial_results: z.boolean().default(true).exactOptional(),
        columnar: z
          .boolean()
          .meta({
            description:
              'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
          })
          .exactOptional(),
        filter: TypesQueryDslQueryContainerSchema.meta({
          description:
            'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
        }).exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'Sets the default timezone of the query.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'Returns results (especially dates) formatted per the conventions of the locale.',
          })
          .exactOptional(),
        params: EsqlTypesESQLParamsSchema.meta({
          description:
            'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
        }).exactOptional(),
        profile: z
          .boolean()
          .meta({
            description:
              'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          }),
        tables: z
          .record(z.string(), z.record(z.string(), EsqlTypesTableValuesContainerSchema))
          .meta({
            description:
              'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
          })
          .exactOptional(),
        include_ccs_metadata: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          })
          .exactOptional(),
        include_execution_metadata: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          })
          .exactOptional(),
        settings: EsqlTypesEsqlQuerySettingsSchema.meta({
          description:
            'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
        }).exactOptional(),
      }),
    )
    .output(EsqlTypesEsqlResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
