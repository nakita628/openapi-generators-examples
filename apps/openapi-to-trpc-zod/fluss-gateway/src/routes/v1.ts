import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        cluster: z.string(),
        max_results: z.int().min(1).max(1000).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(DatabasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabases: t.procedure
    .input(z.object({ cluster: z.string(), database: z.string() }))
    .output(DatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabase: t.procedure
    .input(z.object({ cluster: z.string(), database: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTables: t.procedure
    .input(
      z.object({
        cluster: z.string(),
        database: z.string(),
        max_results: z.int().min(1).max(1000).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(TablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTables: t.procedure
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
    .output(ValidateOnlyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(z.object({ cluster: z.string(), database: z.string(), table: z.string() }))
    .output(TableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(z.object({ cluster: z.string(), database: z.string(), table: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        changes: z
          .array(TableChangeBodySchema)
          .meta({ description: 'The server currently rejects mixing schema and config changes.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTablesTablePartitions: t.procedure
    .input(
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        max_results: z.int().min(1).max(1000).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(PartitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTablesTablePartitions: t.procedure
    .input(
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        partition: z.record(z.string(), z.string()),
      }),
    )
    .output(PartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartition: t.procedure
    .input(
      z.object({
        cluster: z.string(),
        database: z.string(),
        table: z.string(),
        partition: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTablesTableRecords: t.procedure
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
    .output(WriteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenapiJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
