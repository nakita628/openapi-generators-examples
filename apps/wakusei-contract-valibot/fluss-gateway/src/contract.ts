import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        cluster: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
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
    .input(v.object({ cluster: v.string(), database: v.string() }))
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
    .input(v.object({ cluster: v.string(), database: v.string() })),
  getV1ClustersClusterDatabasesDatabaseTables: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{cluster}/databases/{database}/tables',
      tags: ['metadata'],
      summary: 'Lists the tables of one database.',
      successDescription: 'Tables in lexical order',
    })
    .input(
      v.object({
        cluster: v.string(),
        database: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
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
      v.object({
        cluster: v.string(),
        database: v.string(),
        columns: v.array(ColumnBodySchema),
        comment: v.optional(v.nullable(v.string())),
        configs: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Fluss table properties, validated by the server.'),
          ),
        ),
        custom_properties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Custom table metadata; keys must not use the reserved `table.` prefix.'),
          ),
        ),
        distribution: v.optional(v.union([v.null(), DistributionBodySchema])),
        partitioned_by: v.optional(v.array(v.string())),
        primary_key: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Primary-key columns; omit for a log table.'),
          ),
        ),
        table_name: v.string(),
        validate_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Build and validate the definition locally without creating anything.'),
          ),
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
    .input(v.object({ cluster: v.string(), database: v.string(), table: v.string() }))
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
    .input(v.object({ cluster: v.string(), database: v.string(), table: v.string() })),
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
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        changes: v.pipe(
          v.array(TableChangeBodySchema),
          v.description('The server currently rejects mixing schema and config changes.'),
        ),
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
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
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
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        partition: v.record(v.string(), v.string()),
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
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        partition: v.string(),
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
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        entries: v.pipe(v.array(WriteBodyEntryValueSchema), v.minLength(1)),
        partial_update_columns: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.array(v.string()), v.minLength(1))),
            v.description(
              'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
            ),
          ),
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
