import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ClustersResponseSchema,
  ColumnBodySchema,
  DatabaseResponseSchema,
  DatabasesResponseSchema,
  DistributionBodySchema,
  HealthResponseSchema,
  PartitionResponseSchema,
  PartitionsResponseSchema,
  ReadyResponseSchema,
  TableChangeBodySchema,
  TableResponseSchema,
  TablesResponseSchema,
  ValidateOnlyResponseSchema,
  WriteBodyEntryValueSchema,
  WriteResponseSchema,
} from './components'

export const contract = {
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['health'],
      summary: 'Returns process liveness and uptime without a backend RPC.',
      successDescription: 'Gateway liveness and uptime',
    })
    .output(HealthResponseSchema),
  getReady: oc
    .route({
      method: 'GET',
      path: '/ready',
      tags: ['health'],
      summary: 'Readiness for load balancers and readiness probes.',
      description:
        '`/health` is liveness and stays 200 while the process answers, so a liveness probe never\nrestarts a draining process; this route reports acceptance instead. Readiness covers the process\nlifecycle only: Fluss cluster availability surfaces through request errors and metrics, not by\nunloading every gateway instance at once.',
      successDescription: 'The gateway accepts application traffic',
    })
    .output(ReadyResponseSchema),
  getV1Clusters: oc
    .route({
      method: 'GET',
      path: '/v1/clusters',
      tags: ['metadata'],
      summary: 'Lists the configured clusters.',
      description:
        'This is a configuration echo: it touches no connection, so it answers at the same speed whether\nFluss is up or down, and a caller polling it cannot turn into a burst of connection attempts. It\ndeliberately carries **no** reachability field — the gateway has no background probe, so any such\nfield would report the outcome of some earlier request rather than the current state. Whether a\ncluster can be served shows up in the errors of its own requests and in the `connections_*` metrics.',
      successDescription: 'Configured cluster IDs in lexical order',
    })
    .output(ClustersResponseSchema),
  getV1ClustersClusterDatabases: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{cluster}/databases',
      tags: ['metadata'],
      summary: 'Lists the databases of one configured cluster.',
      successDescription: 'Databases in lexical order',
    })
    .input(
      type({
        cluster: type('string'),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_token?': type('string'),
      }),
    )
    .output(DatabasesResponseSchema),
  postV1ClustersClusterDatabases: oc
    .route({
      method: 'POST',
      path: '/v1/clusters/{cluster}/databases',
      tags: ['ddl'],
      summary: 'Creates one database.',
      successStatus: 201,
      successDescription: 'The created database',
    })
    .input(type({ cluster: type('string'), database: type('string') }))
    .output(DatabaseResponseSchema),
  deleteV1ClustersClusterDatabasesDatabase: oc
    .route({
      method: 'DELETE',
      path: '/v1/clusters/{cluster}/databases/{database}',
      tags: ['ddl'],
      summary: 'Drops a database only if it contains no tables.',
      successStatus: 204,
      successDescription: 'The database was dropped',
    })
    .input(type({ cluster: type('string'), database: type('string') })),
  getV1ClustersClusterDatabasesDatabaseTables: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{cluster}/databases/{database}/tables',
      tags: ['metadata'],
      summary: 'Lists the tables of one database.',
      successDescription: 'Tables in lexical order',
    })
    .input(
      type({
        cluster: type('string'),
        database: type('string'),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_token?': type('string'),
      }),
    )
    .output(TablesResponseSchema),
  postV1ClustersClusterDatabasesDatabaseTables: oc
    .route({
      method: 'POST',
      path: '/v1/clusters/{cluster}/databases/{database}/tables',
      tags: ['ddl'],
      summary: 'Creates one table, or validates its definition without creating it.',
      successDescription: 'Dry run: fluss-rs accepted the definition and nothing was created',
    })
    .input(
      type({
        cluster: type('string'),
        database: type('string'),
        columns: type(ColumnBodySchema).array(),
        'comment?': type('string | null'),
        'configs?': type({ '[string]': 'string' }).describe(
          'Fluss table properties, validated by the server.',
        ),
        'custom_properties?': type({ '[string]': 'string' }).describe(
          'Custom table metadata; keys must not use the reserved `table.` prefix.',
        ),
        'distribution?': type('null').or(DistributionBodySchema),
        'partitioned_by?': type('string[]'),
        'primary_key?': type('string[] | null').describe(
          'Primary-key columns; omit for a log table.',
        ),
        table_name: type('string'),
        'validate_only?': type('boolean').describe(
          'Build and validate the definition locally without creating anything.',
        ),
      }),
    )
    .output(ValidateOnlyResponseSchema),
  getV1ClustersClusterDatabasesDatabaseTablesTable: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{cluster}/databases/{database}/tables/{table}',
      tags: ['metadata'],
      summary: 'Describes one table: its schema, keys, distribution, partitioning, and properties.',
      successDescription: 'The table metadata',
    })
    .input(type({ cluster: type('string'), database: type('string'), table: type('string') }))
    .output(TableResponseSchema),
  deleteV1ClustersClusterDatabasesDatabaseTablesTable: oc
    .route({
      method: 'DELETE',
      path: '/v1/clusters/{cluster}/databases/{database}/tables/{table}',
      tags: ['ddl'],
      summary: 'Drops one table.',
      successStatus: 204,
      successDescription: 'The table was dropped',
    })
    .input(type({ cluster: type('string'), database: type('string'), table: type('string') })),
  patchV1ClustersClusterDatabasesDatabaseTablesTable: oc
    .route({
      method: 'PATCH',
      path: '/v1/clusters/{cluster}/databases/{database}/tables/{table}',
      tags: ['ddl'],
      summary: 'Applies one group of schema or config changes to a table.',
      successStatus: 204,
      successDescription: 'The table was altered; GET the same URL to read its metadata',
    })
    .input(
      type({
        cluster: type('string'),
        database: type('string'),
        table: type('string'),
        changes: type(TableChangeBodySchema)
          .array()
          .describe('The server currently rejects mixing schema and config changes.'),
      }),
    ),
  getV1ClustersClusterDatabasesDatabaseTablesTablePartitions: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions',
      tags: ['metadata'],
      summary: 'Lists the partitions of one partitioned table.',
      successDescription: 'Partitions in partition-name order',
    })
    .input(
      type({
        cluster: type('string'),
        database: type('string'),
        table: type('string'),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_token?': type('string'),
      }),
    )
    .output(PartitionsResponseSchema),
  postV1ClustersClusterDatabasesDatabaseTablesTablePartitions: oc
    .route({
      method: 'POST',
      path: '/v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions',
      tags: ['ddl'],
      summary: 'Creates one partition of a partitioned table.',
      successStatus: 201,
      successDescription: 'The created partition',
    })
    .input(
      type({
        cluster: type('string'),
        database: type('string'),
        table: type('string'),
        partition: type({ '[string]': 'string' }),
      }),
    )
    .output(PartitionResponseSchema),
  deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartition: oc
    .route({
      method: 'DELETE',
      path: '/v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions/{partition}',
      tags: ['ddl'],
      summary: 'Drops one partition by its Fluss name.',
      successStatus: 204,
      successDescription: 'The partition was dropped',
    })
    .input(
      type({
        cluster: type('string'),
        database: type('string'),
        table: type('string'),
        partition: type('string'),
      }),
    ),
  postV1ClustersClusterDatabasesDatabaseTablesTableRecords: oc
    .route({
      method: 'POST',
      path: '/v1/clusters/{cluster}/databases/{database}/tables/{table}/records',
      tags: ['records'],
      summary: 'Writes a batch of records to a table',
      description:
        "Writes a batch in input order after validating every row against the table schema. A validation failure rejects the whole batch with 400 before anything is submitted. Delivery is at least once from the caller's perspective: the gateway never resubmits after submission, but client retries and caller retries can duplicate log appends. An entry whose code is `timeout` may have been applied, and entries sharing one accumulator batch can share a verdict.",
      successDescription:
        'Ordered entry outcomes; completion can be indeterminate after submission',
    })
    .input(
      type({
        cluster: type('string'),
        database: type('string'),
        table: type('string'),
        entries: type(type(WriteBodyEntryValueSchema).array()).and(type('unknown[] >= 1')),
        'partial_update_columns?': type(type('string[]').and(type('unknown[] >= 1')))
          .or('null')
          .describe(
            'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
          ),
      }),
    )
    .output(WriteResponseSchema),
  getV1OpenapiJson: oc.route({
    method: 'GET',
    path: '/v1/openapi.json',
    tags: ['metadata'],
    summary: 'Serves the generated OpenAPI 3.1 document as JSON.',
    successDescription: 'OpenAPI 3.1 document',
  }),
}
