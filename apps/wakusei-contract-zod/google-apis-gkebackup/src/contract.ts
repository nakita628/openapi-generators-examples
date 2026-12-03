import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BackupConfigSchema,
  ClusterMetadataSchema,
  EmptySchema,
  EncryptionKeySchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  ListBackupPlansResponseSchema,
  ListBackupsResponseSchema,
  ListLocationsResponseSchema,
  ListRestorePlansResponseSchema,
  ListRestoresResponseSchema,
  ListVolumeBackupsResponseSchema,
  ListVolumeRestoresResponseSchema,
  NamespacedNamesSchema,
  NamespacesSchema,
  PolicySchema,
  RestoreConfigSchema,
  RetentionPolicySchema,
  ScheduleSchema,
  TestIamPermissionsResponseSchema,
  VolumeRestoreSchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Retrieve the details of a single VolumeRestore.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(VolumeRestoreSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes an existing Restore.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Update a Restore.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        backup: z
          .string()
          .meta({
            description:
              "Required. Immutable. A reference to the Backup used as the source from which this Restore will restore. Note that this Backup must be a sub-resource of the RestorePlan's backup_plan. Format: `projects/*/locations/*/backupPlans/*/backups/*`.",
          })
          .exactOptional(),
        cluster: z
          .string()
          .meta({
            description:
              "Output only. The target cluster into which this Restore will restore data. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` Inherited from parent RestorePlan's cluster value.",
            readOnly: true,
          })
          .exactOptional(),
        completeTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp of when the restore operation completed.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when this Restore resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'User specified descriptive string for this Restore.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestore`, and systems are expected to put that etag in the request to `UpdateRestore` or `DeleteRestore` to ensure that their change will be applied to the same version of the resource.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'A set of custom labels supplied by user.' })
          .exactOptional(),
        resourcesExcludedCount: z
          .int32()
          .meta({
            description: 'Output only. Number of resources excluded during the restore execution.',
            readOnly: true,
          })
          .exactOptional(),
        resourcesFailedCount: z
          .int32()
          .meta({
            description:
              'Output only. Number of resources that failed to be restored during the restore execution.',
            readOnly: true,
          })
          .exactOptional(),
        resourcesRestoredCount: z
          .int32()
          .meta({
            description: 'Output only. Number of resources restored during the restore execution.',
            readOnly: true,
          })
          .exactOptional(),
        restoreConfig: RestoreConfigSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'DELETING'])
          .meta({ description: 'Output only. The current state of the Restore.', readOnly: true })
          .exactOptional(),
        stateReason: z
          .string()
          .meta({
            description:
              'Output only. Human-readable description of why the Restore is in its current state.',
            readOnly: true,
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when this Restore resource was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        volumesRestoredCount: z
          .int32()
          .meta({
            description: 'Output only. Number of volumes restored during the restore execution.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema),
  deleteV1NameOperations: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}/operations',
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  postV1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1ParentBackupPlans: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/backupPlans',
      tags: ['projects'],
      description: 'Lists BackupPlans in a given location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupPlansResponseSchema),
  postV1ParentBackupPlans: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/backupPlans',
      tags: ['projects'],
      description: 'Creates a new BackupPlan in a given location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        backupPlanId: z.string().exactOptional(),
        backupConfig: BackupConfigSchema.exactOptional(),
        backupSchedule: ScheduleSchema.exactOptional(),
        cluster: z
          .string()
          .meta({
            description:
              'Required. Immutable. The source cluster from which Backups will be created via this BackupPlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when this BackupPlan resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        deactivated: z
          .boolean()
          .meta({
            description:
              'This flag indicates whether this BackupPlan has been deactivated. Setting this field to True locks the BackupPlan such that no further updates will be allowed (except deletes), including the deactivated field itself. It also prevents any new Backups from being created via this BackupPlan (including scheduled Backups). Default: False',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'User specified descriptive string for this BackupPlan.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              "Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup plan from overwriting each other. It is strongly suggested that systems make use of the 'etag' in the read-modify-write cycle to perform BackupPlan updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackupPlan`, and systems are expected to put that etag in the request to `UpdateBackupPlan` or `DeleteBackupPlan` to ensure that their change will be applied to the same version of the resource.",
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'A set of custom labels supplied by user.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The full name of the BackupPlan resource. Format: `projects/*/locations/*/backupPlans/*`',
            readOnly: true,
          })
          .exactOptional(),
        protectedPodCount: z
          .int32()
          .meta({
            description:
              'Output only. The number of Kubernetes Pods backed up in the last successful Backup created via this BackupPlan.',
            readOnly: true,
          })
          .exactOptional(),
        retentionPolicy: RetentionPolicySchema.exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when this BackupPlan resource was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentBackups: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/backups',
      tags: ['projects'],
      description: 'Lists the Backups for a given BackupPlan.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListBackupsResponseSchema),
  postV1ParentBackups: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/backups',
      tags: ['projects'],
      description: 'Creates a Backup for the given BackupPlan.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        backupId: z.string().exactOptional(),
        allNamespaces: z
          .boolean()
          .meta({
            description: 'Output only. If True, all namespaces were included in the Backup.',
            readOnly: true,
          })
          .exactOptional(),
        clusterMetadata: ClusterMetadataSchema.exactOptional(),
        completeTime: z
          .string()
          .meta({ description: 'Output only. Completion time of the Backup', readOnly: true })
          .exactOptional(),
        configBackupSizeBytes: z
          .string()
          .meta({
            description: 'Output only. The size of the config backup in bytes.',
            readOnly: true,
          })
          .exactOptional(),
        containsSecrets: z
          .boolean()
          .meta({
            description:
              "Output only. Whether or not the Backup contains Kubernetes Secrets. Controlled by the parent BackupPlan's include_secrets value.",
            readOnly: true,
          })
          .exactOptional(),
        containsVolumeData: z
          .boolean()
          .meta({
            description:
              "Output only. Whether or not the Backup contains volume data. Controlled by the parent BackupPlan's include_volume_data value.",
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when this Backup resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        deleteLockDays: z
          .int32()
          .meta({
            description:
              'Minimum age for this Backup (in days). If this field is set to a non-zero value, the Backup will be "locked" against deletion (either manual or automatic deletion) for the number of days provided (measured from the creation time of the Backup). MUST be an integer value between 0-90 (inclusive). Defaults to parent BackupPlan\'s backup_delete_lock_days setting and may only be increased (either at creation time or in a subsequent update).',
          })
          .exactOptional(),
        deleteLockExpireTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which an existing delete lock will expire for this backup (calculated from create_time + delete_lock_days).',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'User specified descriptive string for this Backup.' })
          .exactOptional(),
        encryptionKey: EncryptionKeySchema.exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform backup updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackup`, and systems are expected to put that etag in the request to `UpdateBackup` or `DeleteBackup` to ensure that their change will be applied to the same version of the resource.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'A set of custom labels supplied by user.' })
          .exactOptional(),
        manual: z
          .boolean()
          .meta({
            description:
              'Output only. This flag indicates whether this Backup resource was created manually by a user or via a schedule in the BackupPlan. A value of True means that the Backup was created manually.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The fully qualified name of the Backup. `projects/*/locations/*/backupPlans/*/backups/*`',
            readOnly: true,
          })
          .exactOptional(),
        podCount: z
          .int32()
          .meta({
            description:
              'Output only. The total number of Kubernetes Pods contained in the Backup.',
            readOnly: true,
          })
          .exactOptional(),
        resourceCount: z
          .int32()
          .meta({
            description:
              'Output only. The total number of Kubernetes resources included in the Backup.',
            readOnly: true,
          })
          .exactOptional(),
        retainDays: z
          .int32()
          .meta({
            description:
              "The age (in days) after which this Backup will be automatically deleted. Must be an integer value >= 0: - If 0, no automatic deletion will occur for this Backup. - If not 0, this must be >= delete_lock_days and <= 365. Once a Backup is created, this value may only be increased. Defaults to the parent BackupPlan's backup_retain_days value.",
          })
          .exactOptional(),
        retainExpireTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which this Backup will be automatically deleted (calculated from create_time + retain_days).',
            readOnly: true,
          })
          .exactOptional(),
        selectedApplications: NamespacedNamesSchema.exactOptional(),
        selectedNamespaces: NamespacesSchema.exactOptional(),
        sizeBytes: z
          .string()
          .meta({
            description:
              'Output only. The total size of the Backup in bytes = config backup size + sum(volume backup sizes)',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'DELETING'])
          .meta({ description: 'Output only. Current state of the Backup', readOnly: true })
          .exactOptional(),
        stateReason: z
          .string()
          .meta({
            description:
              'Output only. Human-readable description of why the backup is in the current `state`.',
            readOnly: true,
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. Server generated global unique identifier of [UUID4](https://en.wikipedia.org/wiki/Universally_unique_identifier)',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when this Backup resource was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        volumeCount: z
          .int32()
          .meta({
            description: 'Output only. The total number of volume backups contained in the Backup.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentRestorePlans: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/restorePlans',
      tags: ['projects'],
      description: 'Lists RestorePlans in a given location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListRestorePlansResponseSchema),
  postV1ParentRestorePlans: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/restorePlans',
      tags: ['projects'],
      description: 'Creates a new RestorePlan in a given location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        restorePlanId: z.string().exactOptional(),
        backupPlan: z
          .string()
          .meta({
            description:
              'Required. Immutable. A reference to the BackupPlan from which Backups may be used as the source for Restores created via this RestorePlan. Format: `projects/*/locations/*/backupPlans/*`.',
          })
          .exactOptional(),
        cluster: z
          .string()
          .meta({
            description:
              "Required. Immutable. The target cluster into which Restores created via this RestorePlan will restore data. NOTE: the cluster's region must be the same as the RestorePlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`",
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when this RestorePlan resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'User specified descriptive string for this RestorePlan.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestorePlan`, and systems are expected to put that etag in the request to `UpdateRestorePlan` or `DeleteRestorePlan` to ensure that their change will be applied to the same version of the resource.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'A set of custom labels supplied by user.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The full name of the RestorePlan resource. Format: `projects/*/locations/*/restorePlans/*`.',
            readOnly: true,
          })
          .exactOptional(),
        restoreConfig: RestoreConfigSchema.exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when this RestorePlan resource was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentRestores: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/restores',
      tags: ['projects'],
      description: 'Lists the Restores for a given RestorePlan.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListRestoresResponseSchema),
  postV1ParentRestores: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/restores',
      tags: ['projects'],
      description: 'Creates a new Restore for the given RestorePlan.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        restoreId: z.string().exactOptional(),
        backup: z
          .string()
          .meta({
            description:
              "Required. Immutable. A reference to the Backup used as the source from which this Restore will restore. Note that this Backup must be a sub-resource of the RestorePlan's backup_plan. Format: `projects/*/locations/*/backupPlans/*/backups/*`.",
          })
          .exactOptional(),
        cluster: z
          .string()
          .meta({
            description:
              "Output only. The target cluster into which this Restore will restore data. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` Inherited from parent RestorePlan's cluster value.",
            readOnly: true,
          })
          .exactOptional(),
        completeTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp of when the restore operation completed.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when this Restore resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'User specified descriptive string for this Restore.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestore`, and systems are expected to put that etag in the request to `UpdateRestore` or `DeleteRestore` to ensure that their change will be applied to the same version of the resource.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'A set of custom labels supplied by user.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The full name of the Restore resource. Format: `projects/*/locations/*/restorePlans/*/restores/*`',
            readOnly: true,
          })
          .exactOptional(),
        resourcesExcludedCount: z
          .int32()
          .meta({
            description: 'Output only. Number of resources excluded during the restore execution.',
            readOnly: true,
          })
          .exactOptional(),
        resourcesFailedCount: z
          .int32()
          .meta({
            description:
              'Output only. Number of resources that failed to be restored during the restore execution.',
            readOnly: true,
          })
          .exactOptional(),
        resourcesRestoredCount: z
          .int32()
          .meta({
            description: 'Output only. Number of resources restored during the restore execution.',
            readOnly: true,
          })
          .exactOptional(),
        restoreConfig: RestoreConfigSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'DELETING'])
          .meta({ description: 'Output only. The current state of the Restore.', readOnly: true })
          .exactOptional(),
        stateReason: z
          .string()
          .meta({
            description:
              'Output only. Human-readable description of why the Restore is in its current state.',
            readOnly: true,
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when this Restore resource was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        volumesRestoredCount: z
          .int32()
          .meta({
            description: 'Output only. Number of volumes restored during the restore execution.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentVolumeBackups: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/volumeBackups',
      tags: ['projects'],
      description: 'Lists the VolumeBackups for a given Backup.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListVolumeBackupsResponseSchema),
  getV1ParentVolumeRestores: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/volumeRestores',
      tags: ['projects'],
      description: 'Lists the VolumeRestores for a given Restore.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListVolumeRestoresResponseSchema),
  getV1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'options.requestedPolicyVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(PolicySchema),
  postV1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        policy: PolicySchema.exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema),
  postV1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
