import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getV1Clusters: t.procedure.output(Schema.toStandardSchemaV1(ClustersResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ClustersClusterDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.String,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabasesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cluster: Schema.String, database: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DatabaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cluster: Schema.String, database: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.String,
          database: Schema.String,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TablesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.String,
          database: Schema.String,
          columns: Schema.Array(ColumnBodySchema),
          comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configs: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Fluss table properties, validated by the server.',
            }),
          ),
          custom_properties: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Custom table metadata; keys must not use the reserved `table.` prefix.',
            }),
          ),
          distribution: Schema.optionalKey(Schema.Union([Schema.Null, DistributionBodySchema])),
          partitioned_by: Schema.optionalKey(Schema.Array(Schema.String)),
          primary_key: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Primary-key columns; omit for a log table.',
            }),
          ),
          table_name: Schema.String,
          validate_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Build and validate the definition locally without creating anything.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValidateOnlyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.String, database: Schema.String, table: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster: Schema.String, database: Schema.String, table: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.String,
          database: Schema.String,
          table: Schema.String,
          changes: Schema.Array(TableChangeBodySchema).annotate({
            description: 'The server currently rejects mixing schema and config changes.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTablesTablePartitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.String,
          database: Schema.String,
          table: Schema.String,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTablesTablePartitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.String,
          database: Schema.String,
          table: Schema.String,
          partition: Schema.Record(Schema.String, Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.String,
          database: Schema.String,
          table: Schema.String,
          partition: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTablesTableRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.String,
          database: Schema.String,
          table: Schema.String,
          entries: Schema.Array(WriteBodyEntryValueSchema).check(Schema.isMinLength(1)),
          partial_update_columns: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isMinLength(1))).annotate({
              description:
                'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WriteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenapiJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
