import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ index: TypesIndicesSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationReindexIndexStatus: t.procedure
    .input(z.object({ index: TypesIndicesSchema }))
    .output(
      z.object({
        start_time: TypesDateTimeSchema.exactOptional(),
        start_time_millis: TypesEpochTimeUnitMillisSchema,
        complete: z.boolean(),
        total_indices_in_data_stream: z.number(),
        total_indices_requiring_upgrade: z.number(),
        successes: z.number(),
        in_progress: z.array(IndicesGetMigrateReindexStatusStatusInProgressSchema),
        pending: z.number(),
        errors: z.array(IndicesGetMigrateReindexStatusStatusErrorSchema),
        exception: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMigrationReindex: t.procedure
    .input(IndicesMigrateReindexMigrateReindexSchema)
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationDeprecations: t.procedure
    .output(
      z.object({
        cluster_settings: z
          .array(MigrationDeprecationsDeprecationSchema)
          .meta({ description: 'Cluster-level deprecation warnings.' }),
        index_settings: z
          .record(z.string(), z.array(MigrationDeprecationsDeprecationSchema))
          .meta({
            description:
              'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
          }),
        data_streams: z.record(z.string(), z.array(MigrationDeprecationsDeprecationSchema)),
        node_settings: z
          .array(MigrationDeprecationsDeprecationSchema)
          .meta({
            description:
              'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
          }),
        ml_settings: z
          .array(MigrationDeprecationsDeprecationSchema)
          .meta({ description: 'Machine learning-related deprecation warnings.' }),
        templates: z
          .record(z.string(), z.array(MigrationDeprecationsDeprecationSchema))
          .meta({
            description:
              'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
          }),
        ilm_policies: z
          .record(z.string(), z.array(MigrationDeprecationsDeprecationSchema))
          .meta({ description: 'ILM policy warnings are sectioned off per policy.' }),
        repositories: z
          .record(z.string(), z.array(MigrationDeprecationsDeprecationSchema))
          .meta({ description: 'Snapshot repository warnings are sectioned off per repository.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationSystemFeatures: t.procedure
    .output(
      z.object({
        features: z.array(MigrationGetFeatureUpgradeStatusMigrationFeatureSchema),
        migration_status: MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMigrationSystemFeatures: t.procedure
    .output(
      z.object({
        accepted: z.boolean(),
        features: z.array(MigrationPostFeatureUpgradeMigrationFeatureSchema).exactOptional(),
        reason: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
