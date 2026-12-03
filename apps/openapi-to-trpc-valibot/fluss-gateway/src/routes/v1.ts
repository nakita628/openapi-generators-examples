import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClustersResponseSchema,
  ColumnBodySchema,
  DatabaseResponseSchema,
  DatabasesResponseSchema,
  DistributionBodySchema,
  PartitionResponseSchema,
  PartitionsResponseSchema,
  TableChangeBodySchema,
  TableResponseSchema,
  TablesResponseSchema,
  ValidateOnlyResponseSchema,
  WriteBodyEntryValueSchema,
  WriteResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Clusters: t.procedure.output(ClustersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ClustersClusterDatabases: t.procedure
    .input(
      v.object({
        cluster: v.string(),
        max_results: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        page_token: v.optional(v.string()),
      }),
    )
    .output(DatabasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabases: t.procedure
    .input(v.object({ cluster: v.string(), database: v.string() }))
    .output(DatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabase: t.procedure
    .input(v.object({ cluster: v.string(), database: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTables: t.procedure
    .input(
      v.object({
        cluster: v.string(),
        database: v.string(),
        max_results: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        page_token: v.optional(v.string()),
      }),
    )
    .output(TablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTables: t.procedure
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
    .output(ValidateOnlyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(v.object({ cluster: v.string(), database: v.string(), table: v.string() }))
    .output(TableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(v.object({ cluster: v.string(), database: v.string(), table: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTablesTablePartitions: t.procedure
    .input(
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        max_results: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        page_token: v.optional(v.string()),
      }),
    )
    .output(PartitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTablesTablePartitions: t.procedure
    .input(
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        partition: v.record(v.string(), v.string()),
      }),
    )
    .output(PartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartition: t.procedure
    .input(
      v.object({
        cluster: v.string(),
        database: v.string(),
        table: v.string(),
        partition: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTablesTableRecords: t.procedure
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
    .output(WriteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenapiJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
