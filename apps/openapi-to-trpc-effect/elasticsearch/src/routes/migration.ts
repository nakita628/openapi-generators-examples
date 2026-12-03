import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IndicesGetMigrateReindexStatusStatusErrorSchema,
  IndicesGetMigrateReindexStatusStatusInProgressSchema,
  IndicesMigrateReindexMigrateReindexSchema,
  MigrationDeprecationsDeprecationSchema,
  MigrationGetFeatureUpgradeStatusMigrationFeatureSchema,
  MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
  MigrationPostFeatureUpgradeMigrationFeatureSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDateTimeSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIndicesSchema,
} from '../components'

const t = initTRPC.create()

export const migrationRouter = t.router({
  postMigrationReindexIndexCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndicesSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationReindexIndexStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndicesSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(TypesDateTimeSchema),
          start_time_millis: TypesEpochTimeUnitMillisSchema,
          complete: Schema.Boolean,
          total_indices_in_data_stream: Schema.Number,
          total_indices_requiring_upgrade: Schema.Number,
          successes: Schema.Number,
          in_progress: Schema.Array(IndicesGetMigrateReindexStatusStatusInProgressSchema),
          pending: Schema.Number,
          errors: Schema.Array(IndicesGetMigrateReindexStatusStatusErrorSchema),
          exception: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMigrationReindex: t.procedure
    .input(Schema.toStandardSchemaV1(IndicesMigrateReindexMigrateReindexSchema))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationDeprecations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_settings: Schema.Array(MigrationDeprecationsDeprecationSchema).annotate({
            description: 'Cluster-level deprecation warnings.',
          }),
          index_settings: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ).annotate({
            description:
              'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
          }),
          data_streams: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ),
          node_settings: Schema.Array(MigrationDeprecationsDeprecationSchema).annotate({
            description:
              'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
          }),
          ml_settings: Schema.Array(MigrationDeprecationsDeprecationSchema).annotate({
            description: 'Machine learning-related deprecation warnings.',
          }),
          templates: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ).annotate({
            description:
              'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
          }),
          ilm_policies: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ).annotate({ description: 'ILM policy warnings are sectioned off per policy.' }),
          repositories: Schema.Record(
            Schema.String,
            Schema.Array(MigrationDeprecationsDeprecationSchema),
          ).annotate({
            description: 'Snapshot repository warnings are sectioned off per repository.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationSystemFeatures: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          features: Schema.Array(MigrationGetFeatureUpgradeStatusMigrationFeatureSchema),
          migration_status: MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMigrationSystemFeatures: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepted: Schema.Boolean,
          features: Schema.optionalKey(
            Schema.Array(MigrationPostFeatureUpgradeMigrationFeatureSchema),
          ),
          reason: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
