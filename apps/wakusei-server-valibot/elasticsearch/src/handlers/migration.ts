import { os } from '@orpc/server'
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

export const postMigrationReindexIndexCancel = os
  .route({
    method: 'POST',
    path: '/_migration/reindex/{index}/_cancel',
    tags: ['migration'],
    summary: 'Cancel a migration reindex operation',
    description:
      'Cancel a migration reindex attempt for a data stream or index.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(v.object({ index: TypesIndicesSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMigrationReindexIndexStatus = os
  .route({
    method: 'GET',
    path: '/_migration/reindex/{index}/_status',
    tags: ['migration'],
    summary: 'Get the migration reindexing status',
    description:
      'Get the status of a migration reindex attempt for a data stream or index.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMigrationReindex = os
  .route({
    method: 'POST',
    path: '/_migration/reindex',
    tags: ['migration'],
    summary: 'Reindex legacy backing indices',
    description:
      'Reindex all legacy backing indices for a data stream.\nThis operation occurs in a persistent task.\nThe persistent task ID is returned immediately and the reindexing work is completed in that task.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(IndicesMigrateReindexMigrateReindexSchema)
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMigrationDeprecations = os
  .route({
    method: 'GET',
    path: '/_migration/deprecations',
    tags: ['migration'],
    summary: 'Get deprecation information',
    description:
      'Returns information about deprecated features which are in use in the cluster.\nThe reported features include cluster, node, and index level settings that will be removed or changed in the next major version.\nYou must address the reported issues before upgrading to the next major version.\nHowever, no action is required when upgrading within the current major version.\nDeprecated features remain fully supported and will continue to work in the current version, and when upgrading to a newer minor or patch release in the same major version.\nUse this API to review your usage of these features and migrate away from them at your own pace, before upgrading to a new major version.\n\n> info\n> This API is designed for indirect use by the [Upgrade Assistant](https://www.elastic.co/docs/deploy-manage/upgrade/prepare-to-upgrade/upgrade-assistant).\n> We recommend learning about deprecated features using the Upgrade Assistant rather than calling this API directly.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMigrationSystemFeatures = os
  .route({
    method: 'GET',
    path: '/_migration/system_features',
    tags: ['migration'],
    summary: 'Get feature migration information',
    description:
      'Version upgrades sometimes require changes to how features store configuration information and data in system indices.\nCheck which features need to be migrated and the status of any migrations that are in progress.\n\nTIP: This API is designed for indirect use by the Upgrade Assistant.\nYou are strongly recommended to use the Upgrade Assistant.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
  })
  .output(
    v.object({
      features: v.array(MigrationGetFeatureUpgradeStatusMigrationFeatureSchema),
      migration_status: MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMigrationSystemFeatures = os
  .route({
    method: 'POST',
    path: '/_migration/system_features',
    tags: ['migration'],
    summary: 'Start the feature migration',
    description:
      'Version upgrades sometimes require changes to how features store configuration information and data in system indices.\nThis API starts the automatic migration process.\n\nSome functionality might be temporarily unavailable during the migration process.\n\nTIP: The API is designed for indirect use by the Upgrade Assistant. We strongly recommend you use the Upgrade Assistant.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
  })
  .output(
    v.object({
      accepted: v.boolean(),
      features: v.optional(v.array(MigrationPostFeatureUpgradeMigrationFeatureSchema)),
      reason: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
