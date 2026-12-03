import { os } from '@orpc/server'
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

export const postQueryAsync = os
  .route({
    method: 'POST',
    path: '/_query/async',
    tags: ['esql'],
    summary: 'Run an async ES|QL query',
    description:
      'Asynchronously run an ES|QL (Elasticsearch query language) query, monitor its progress, and retrieve results when they become available.\n\nThe API accepts the same parameters and request body as the synchronous query API, along with additional async related properties.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      allow_partial_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      delimiter: v.optional(v.optional(v.string(), ',')),
      drop_null_columns: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
      include_ccs_metadata: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          ),
        ),
      ),
      include_execution_metadata: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          ),
        ),
      ),
      wait_for_completion_timeout: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '1s'),
          v.description(
            'The period to wait for the request to finish.\nBy default, the request waits for 1 second for the query results.\nIf the query completes during this period, results are returned\nOtherwise, a query ID is returned that can later be used to retrieve the results.',
          ),
        ),
      ),
      keep_alive: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '5d'),
          v.description(
            'The period for which the query and its results are stored in the cluster.\nThe default period is five days.\nWhen this period expires, the query and its results are deleted, even if the query is still ongoing.\nIf the `keep_on_completion` parameter is false, Elasticsearch only stores async queries that do not complete within the period set by the `wait_for_completion_timeout` parameter, regardless of this value.',
          ),
        ),
      ),
      keep_on_completion: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether the query and its results are stored in the cluster.\nIf false, the query and its results are stored in the cluster only if the request does not complete during the period set by the `wait_for_completion_timeout` parameter.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryAsyncId = os
  .route({
    method: 'GET',
    path: '/_query/async/{id}',
    tags: ['esql'],
    summary: 'Get async ES|QL query results',
    description:
      'Get the current status and available results or stored results for an ES|QL asynchronous query.\nIf the Elasticsearch security features are enabled, only the user who first submitted the ES|QL query can retrieve the results using this API.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      drop_null_columns: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      format: v.optional(EsqlTypesEsqlFormatSchema),
      keep_alive: v.optional(TypesDurationSchema),
      wait_for_completion_timeout: v.optional(TypesDurationSchema),
    }),
  )
  .output(EsqlTypesAsyncEsqlResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueryAsyncId = os
  .route({
    method: 'DELETE',
    path: '/_query/async/{id}',
    tags: ['esql'],
    summary: 'Delete an async ES|QL query',
    description:
      'If the query is still running, it is cancelled.\nOtherwise, the stored results are deleted.\n\nIf the Elasticsearch security features are enabled, only the following users can use this API to delete a query:\n\n* The authenticated user that submitted the original query request\n* Users with the `cancel_task` cluster privilege\n\n## Required authorization\n\n* Cluster privileges: `cancel_task`\n',
  })
  .input(v.object({ id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryAsyncIdStop = os
  .route({
    method: 'POST',
    path: '/_query/async/{id}/stop',
    tags: ['esql'],
    summary: 'Stop async ES|QL query',
    description:
      'This API interrupts the query execution and returns the results so far.\nIf the Elasticsearch security features are enabled, only the user who first submitted the ES|QL query can stop it.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      drop_null_columns: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(EsqlTypesAsyncEsqlResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryDataSourceName = os
  .route({
    method: 'GET',
    path: '/_query/data_source/{name}',
    tags: ['esql'],
    summary: 'Get ES|QL data sources',
    description:
      'Returns one or more data sources used in ES|QL data federation.\nA concrete-name miss returns `404`; a wildcard pattern or list-all request with no match\nreturns `200` with an empty array.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesNamesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQueryDataSourceName = os
  .route({
    method: 'PUT',
    path: '/_query/data_source/{name}',
    tags: ['esql'],
    summary: 'Create or update an ES|QL data source',
    description:
      'Creates or replaces a named, type-specific data source configuration for ES|QL data federation.\nDatasets reference data source configurations to access external data. Names must be lowercase\nand follow index or alias naming rules.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueryDataSourceName = os
  .route({
    method: 'DELETE',
    path: '/_query/data_source/{name}',
    tags: ['esql'],
    summary: 'Delete ES|QL data sources',
    description:
      'Deletes one or more data sources used in ES|QL data federation.\nFails with `409` if any dataset references one of the named data sources;\ndelete the dependent datasets first.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesNamesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryDatasetName = os
  .route({
    method: 'GET',
    path: '/_query/dataset/{name}',
    tags: ['esql'],
    summary: 'Get ES|QL datasets',
    description:
      'Returns one or more datasets used in ES|QL data federation.\nA concrete-name miss returns `404`; a wildcard pattern or list-all request with no match\nreturns `200` with an empty array.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesNamesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      datasets: v.pipe(
        v.array(EsqlTypesESQLDatasetSchema),
        v.description('The matching datasets.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQueryDatasetName = os
  .route({
    method: 'PUT',
    path: '/_query/dataset/{name}',
    tags: ['esql'],
    summary: 'Create or update an ES|QL dataset',
    description:
      'Creates or replaces a dataset that references a data source in ES|QL data federation.\nDataset names participate in the index namespace and must follow index or alias naming rules.\nReturns `404` if the referenced data source does not exist.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueryDatasetName = os
  .route({
    method: 'DELETE',
    path: '/_query/dataset/{name}',
    tags: ['esql'],
    summary: 'Delete ES|QL datasets',
    description:
      'Deletes one or more datasets used in ES|QL data federation.\nIf any specified dataset does not exist, the request fails and no datasets are deleted.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      name: TypesNamesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryViewName = os
  .route({
    method: 'GET',
    path: '/_query/view/{name}',
    tags: ['esql'],
    summary: 'Get an ES|QL view',
    description:
      'Returns one or more stored views. A reserved view includes `reserved` set to `true`.\n\n## Required authorization\n\n* Index privileges: `read_view_metadata`\n',
  })
  .input(v.object({ name: TypesIdsSchema }))
  .output(v.object({ views: v.array(EsqlTypesESQLViewSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQueryViewName = os
  .route({
    method: 'PUT',
    path: '/_query/view/{name}',
    tags: ['esql'],
    summary: 'Create or update an ES|QL view',
    description:
      'Stores an ES|QL query that runs whenever the view is referenced.\nA query that cannot be parsed is rejected. Replacing a reserved view fails.\n\n## Required authorization\n\n* Index privileges: `create_view`\n',
  })
  .input(
    v.object({
      name: TypesIdSchema,
      validate: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueryViewName = os
  .route({
    method: 'DELETE',
    path: '/_query/view/{name}',
    tags: ['esql'],
    summary: 'Delete an ES|QL view',
    description:
      'Deletes a stored ES|QL view. Deleting a reserved view fails.\n\n## Required authorization\n\n* Index privileges: `delete_view`\n',
  })
  .input(v.object({ name: TypesIdsSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryDataSource = os
  .route({
    method: 'GET',
    path: '/_query/data_source',
    tags: ['esql'],
    summary: 'Get ES|QL data sources',
    description:
      'Returns one or more data sources used in ES|QL data federation.\nA concrete-name miss returns `404`; a wildcard pattern or list-all request with no match\nreturns `200` with an empty array.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(v.object({ master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryDataset = os
  .route({
    method: 'GET',
    path: '/_query/dataset',
    tags: ['esql'],
    summary: 'Get ES|QL datasets',
    description:
      'Returns one or more datasets used in ES|QL data federation.\nA concrete-name miss returns `404`; a wildcard pattern or list-all request with no match\nreturns `200` with an empty array.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(v.object({ master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')) }))
  .output(
    v.object({
      datasets: v.pipe(
        v.array(EsqlTypesESQLDatasetSchema),
        v.description('The matching datasets.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryQueriesId = os
  .route({
    method: 'GET',
    path: '/_query/queries/{id}',
    tags: ['esql'],
    summary: 'Get a specific running ES|QL query information',
    description:
      'Returns an object extended information about a running ES|QL query.\n\n## Required authorization\n\n* Cluster privileges: `monitor_esql`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryView = os
  .route({
    method: 'GET',
    path: '/_query/view',
    tags: ['esql'],
    summary: 'Get an ES|QL view',
    description:
      'Returns one or more stored views. A reserved view includes `reserved` set to `true`.\n\n## Required authorization\n\n* Index privileges: `read_view_metadata`\n',
  })
  .output(v.object({ views: v.array(EsqlTypesESQLViewSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryQueries = os
  .route({
    method: 'GET',
    path: '/_query/queries',
    tags: ['esql'],
    summary: 'Get running ES|QL queries information',
    description:
      'Returns an object containing IDs and other information about the running ES|QL queries.\n\n## Required authorization\n\n* Cluster privileges: `monitor_esql`\n',
  })
  .output(v.object({ queries: v.record(v.string(), EsqlListQueriesBodySchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuery = os
  .route({
    method: 'POST',
    path: '/_query',
    tags: ['esql'],
    summary: 'Run an ES|QL query',
    description:
      'Get search results for an ES|QL (Elasticsearch query language) query.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      format: v.optional(EsqlTypesEsqlFormatSchema),
      delimiter: v.optional(v.optional(v.string(), ',')),
      drop_null_columns: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      allow_partial_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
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
      include_ccs_metadata: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true` and performing a cross-cluster/cross-project query, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.',
          ),
        ),
      ),
      include_execution_metadata: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the response will include an extra `_clusters`\nobject with information about the clusters that participated in the search along with info such as shards\ncount.\nThis is similar to `include_ccs_metadata`, but it also returns metadata when the query is not CCS/CPS',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
