import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ index: TypesIndicesSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationReindexIndexStatus: t.procedure
    .input(v.object({ index: TypesIndicesSchema }))
    .output(
      v.object({
        start_time: v.optional(TypesDateTimeSchema),
        start_time_millis: TypesEpochTimeUnitMillisSchema,
        complete: v.boolean(),
        total_indices_in_data_stream: v.number(),
        total_indices_requiring_upgrade: v.number(),
        successes: v.number(),
        in_progress: v.array(IndicesGetMigrateReindexStatusStatusInProgressSchema),
        pending: v.number(),
        errors: v.array(IndicesGetMigrateReindexStatusStatusErrorSchema),
        exception: v.optional(v.string()),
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
      v.object({
        cluster_settings: v.pipe(
          v.array(MigrationDeprecationsDeprecationSchema),
          v.description('Cluster-level deprecation warnings.'),
        ),
        index_settings: v.pipe(
          v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
          v.description(
            'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
          ),
        ),
        data_streams: v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
        node_settings: v.pipe(
          v.array(MigrationDeprecationsDeprecationSchema),
          v.description(
            'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
          ),
        ),
        ml_settings: v.pipe(
          v.array(MigrationDeprecationsDeprecationSchema),
          v.description('Machine learning-related deprecation warnings.'),
        ),
        templates: v.pipe(
          v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
          v.description(
            'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
          ),
        ),
        ilm_policies: v.pipe(
          v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
          v.description('ILM policy warnings are sectioned off per policy.'),
        ),
        repositories: v.pipe(
          v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
          v.description('Snapshot repository warnings are sectioned off per repository.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationSystemFeatures: t.procedure
    .output(
      v.object({
        features: v.array(MigrationGetFeatureUpgradeStatusMigrationFeatureSchema),
        migration_status: MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMigrationSystemFeatures: t.procedure
    .output(
      v.object({
        accepted: v.boolean(),
        features: v.optional(v.array(MigrationPostFeatureUpgradeMigrationFeatureSchema)),
        reason: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
