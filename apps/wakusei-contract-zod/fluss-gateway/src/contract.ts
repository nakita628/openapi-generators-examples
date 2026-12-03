import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        cluster: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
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
    .input(z.object({ cluster: z.string(), database: z.string() }))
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
    .input(z.object({ cluster: z.string(), database: z.string() })),
  getV1ClustersClusterDatabasesDatabaseTables: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{cluster}/databases/{database}/tables',
      tags: ['metadata'],
      summary: 'Lists the tables of one database.',
      successDescription: 'Tables in lexical order',
    })
    .input(
      z.object({
        cluster: z.string(),
        database: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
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
      z.object({
        cluster: z.string(),
        database: z.string(),
        columns: z.array(ColumnBodySchema),
        comment: z.string().nullable().exactOptional(),
        configs: z
          .record(z.string(), z.string())
          .meta({ description: 'Fluss table properties, validated by the server.' })
          .exactOptional(),
        custom_properties: z
          .record(z.string(), z.string())
          .meta({
            description: 'Custom table metadata; keys must not use the reserved `table.` prefix.',
          })
          .exactOptional(),
        distribution: z.xor([z.null(), DistributionBodySchema]).exactOptional(),
        partitioned_by: z.array(z.string()).exactOptional(),
        primary_key: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Primary-key columns; omit for a log table.' })
          .exactOptional(),
        table_name: z.string(),
        validate_only: z
          .boolean()
          .meta({
            description: 'Build and validate the definition locally without creating anything.',
          })
          .exactOptional(),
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
    .input(z.object({ cluster: z.string(), database: z.string(), table: z.string() }))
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
    .input(z.object({ cluster: z.string(), database: z.string(), table: z.string() })),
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
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        changes: z
          .array(TableChangeBodySchema)
          .meta({ description: 'The server currently rejects mixing schema and config changes.' }),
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
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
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
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        partition: z.record(z.string(), z.string()),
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
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        partition: z.string(),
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
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        entries: z.array(WriteBodyEntryValueSchema).min(1),
        partial_update_columns: z
          .array(z.string())
          .min(1)
          .nullable()
          .meta({
            description:
              'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
          })
          .exactOptional(),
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
