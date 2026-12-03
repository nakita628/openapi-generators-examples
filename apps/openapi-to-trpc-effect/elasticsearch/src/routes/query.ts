import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_partial_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          delimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(','))),
          drop_null_columns: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          format: Schema.optionalKey(EsqlTypesEsqlFormatSchema),
          columnar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
            }),
          ),
          filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sets the default timezone of the query.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Returns results (especially dates) formatted per the conventions of the locale.',
            }),
          ),
          params: Schema.optionalKey(
            EsqlTypesESQLParamsSchema.annotate({
              description:
                'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
            }),
          ),
          query: Schema.String.annotate({
            description:
              'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          }),
          tables: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Record(Schema.String, EsqlTypesTableValuesContainerSchema),
            ).annotate({
              description:
                'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
            }),
          ),
          include_ccs_metadata: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          }),
          include_execution_metadata: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          }),
          wait_for_completion_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1s')),
          ).annotate({
            description:
              'The period to wait for the request to finish.\nBy default, the request waits for 1 second for the query results.\nIf the query completes during this period, results are returned\nOtherwise, a query ID is returned that can later be used to retrieve the results.',
          }),
          keep_alive: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('5d')),
          ).annotate({
            description:
              'The period for which the query and its results are stored in the cluster.\nThe default period is five days.\nWhen this period expires, the query and its results are deleted, even if the query is still ongoing.\nIf the `keep_on_completion` parameter is false, Elasticsearch only stores async queries that do not complete within the period set by the `wait_for_completion_timeout` parameter, regardless of this value.',
          }),
          keep_on_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Indicates whether the query and its results are stored in the cluster.\nIf false, the query and its results are stored in the cluster only if the request does not complete during the period set by the `wait_for_completion_timeout` parameter.',
          }),
          settings: Schema.optionalKey(
            EsqlTypesEsqlQuerySettingsSchema.annotate({
              description:
                'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EsqlTypesAsyncEsqlResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryAsyncId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          drop_null_columns: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          format: Schema.optionalKey(EsqlTypesEsqlFormatSchema),
          keep_alive: Schema.optionalKey(TypesDurationSchema),
          wait_for_completion_timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EsqlTypesAsyncEsqlResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryAsyncId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAsyncIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          drop_null_columns: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EsqlTypesAsyncEsqlResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDataSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_sources: Schema.Array(EsqlTypesESQLDataSourceSchema).annotate({
            description:
              "The matching data sources.\nCredential values in each data source's settings are redacted as `::es_redacted::` in the response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryDataSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          type: Schema.String.annotate({
            description:
              'The data source type. Currently, `s3` is supported.\nThe value must be lowercase and contain no whitespace.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A free-text description of the data source.' }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Type-specific connection and authentication settings.\nFor `s3`, connection settings include `region` and `endpoint`. Authentication settings\ninclude `auth` and the credentials required by the selected authentication method.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryDataSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDatasetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasets: Schema.Array(EsqlTypesESQLDatasetSchema).annotate({
            description: 'The matching datasets.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryDatasetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          data_source: TypesNameSchema.annotate({
            description:
              'The name of the referenced data source. The data source must already exist.',
          }),
          resource: Schema.String.annotate({
            description:
              'The URI that identifies the data to read, resolved against the referenced data source.\nIt can include glob patterns. For example, a recursive pattern can match\nall Parquet files under the `s3://logs-bucket/access` prefix.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A free-text description of the dataset.' }),
          ),
          mappings: Schema.optionalKey(
            EsqlTypesDatasetMappingSchema.annotate({
              description: 'User-declared mapping on the dataset definition',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Format and parsing-specific settings that configure how the resource is read.\nCommon keys include `format`, which explicitly selects a registered format, and\n`partition_detection`, which accepts `auto`, `hive`, `template`, or `none`. Additional\nkeys depend on the format reader. Compression can be inferred from the resource URI.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryDatasetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryViewName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: TypesIdsSchema })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ views: Schema.Array(EsqlTypesESQLViewSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryViewName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesIdSchema,
          validate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          query: Schema.String.annotate({
            description:
              'The ES|QL query string that defines the view. A query that cannot be parsed is rejected.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A free-text description of the view.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryViewName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: TypesIdsSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDataSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_sources: Schema.Array(EsqlTypesESQLDataSourceSchema).annotate({
            description:
              "The matching data sources.\nCredential values in each data source's settings are redacted as `::es_redacted::` in the response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryDataset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasets: Schema.Array(EsqlTypesESQLDatasetSchema).annotate({
            description: 'The matching datasets.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number,
          node: TypesNodeIdSchema,
          start_time_millis: Schema.Number,
          running_time_nanos: Schema.Number,
          query: Schema.String,
          coordinating_node: TypesNodeIdSchema,
          data_nodes: Schema.Array(TypesNodeIdSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryView: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ views: Schema.Array(EsqlTypesESQLViewSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueries: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ queries: Schema.Record(Schema.String, EsqlListQueriesBodySchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(EsqlTypesEsqlFormatSchema),
          delimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(','))),
          drop_null_columns: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          allow_partial_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          columnar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'By default, ES|QL returns results as rows. For example, FROM returns each individual document as one row. For the JSON, YAML, CBOR and smile formats, ES|QL can return the results in a columnar fashion where one row represents all the values of a certain column in the results.',
            }),
          ),
          filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Specify a Query DSL query in the filter parameter to filter the set of documents that an ES|QL query runs on.',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sets the default timezone of the query.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Returns results (especially dates) formatted per the conventions of the locale.',
            }),
          ),
          params: Schema.optionalKey(
            EsqlTypesESQLParamsSchema.annotate({
              description:
                'To avoid any attempts of hacking or code injection, extract the values in a separate list of parameters. Use question mark placeholders (?) in the query string for each of the parameters.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If provided and `true` the response will include an extra `profile` object\nwith information on how the query was executed. This information is for human debugging\nand its format can change at any time but it can give some insight into the performance\nof each part of the query.',
            }),
          ),
          query: Schema.String.annotate({
            description:
              'The ES|QL query API accepts an ES|QL query string in the query parameter, runs it, and returns the results.',
          }),
          tables: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Record(Schema.String, EsqlTypesTableValuesContainerSchema),
            ).annotate({
              description:
                'Tables to use with the LOOKUP operation. The top level key is the table\nname and the next level key is the column name.',
            }),
          ),
          include_ccs_metadata: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          }),
          include_execution_metadata: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          }),
          settings: Schema.optionalKey(
            EsqlTypesEsqlQuerySettingsSchema.annotate({
              description:
                'Per-query settings, the request-body equivalent of the in-query `SET` command.\nFor example, `time_zone` can be supplied here instead of as a top-level field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EsqlTypesEsqlResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
