import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptySchema,
  FileShareConfigSchema,
  ListBackupsResponseSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListSnapshotsResponseSchema,
  NetworkConfigSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        force: v.optional(v.boolean()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the snapshot was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
            ),
          ),
        ),
        filesystemUsedBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Resource labels to represent user provided metadata.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING']),
            v.description('Output only. The snapshot state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        includeUnrevealedLocations: v.optional(v.boolean()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRestore: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        fileShare: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Name of the file share in the Filestore instance that the backup is being restored to.',
            ),
          ),
        ),
        sourceBackup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRevert: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        targetSnapshotId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The snapshot resource ID, in the format 'my-snapshot', where the specified ID is the {snapshot_id} of the fully qualified name like projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentBackups: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListBackupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentBackups: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        backupId: v.optional(v.string()),
        capacityGb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Capacity of the source file share when the backup was created.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the backup was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.',
            ),
          ),
        ),
        downloadBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Amount of bytes that will be downloaded if the backup is restored. This may be different than storage bytes, since sequential backups of the same disk will share storage.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        kmsKey: v.optional(
          v.pipe(v.string(), v.description('Immutable. KMS key name used for data encryption.')),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Resource labels to represent user provided metadata.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        sourceFileShare: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the file share in the source Filestore instance that the backup is created from.',
            ),
          ),
        ),
        sourceInstance: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name of the source Filestore instance, in the format `projects/{project_number}/locations/{location_id}/instances/{instance_id}`, used to create this backup.',
            ),
          ),
        ),
        sourceInstanceTier: v.optional(
          v.pipe(
            v.picklist([
              'TIER_UNSPECIFIED',
              'STANDARD',
              'PREMIUM',
              'BASIC_HDD',
              'BASIC_SSD',
              'HIGH_SCALE_SSD',
              'ENTERPRISE',
            ]),
            v.description(
              'Output only. The service tier of the source Filestore instance that this backup is created from.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'CREATING',
              'FINALIZING',
              'READY',
              'DELETING',
              'INVALID',
            ]),
            v.description('Output only. The backup state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        storageBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The size of the storage used by the backup. As backups share storage, this number is expected to change with backup creation/deletion.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentInstances: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentInstances: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        instanceId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the instance was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the instance (2048 characters or less).'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Server-specified ETag for the instance resource to prevent simultaneous updates from overwriting each other.',
            ),
          ),
        ),
        fileShares: v.optional(
          v.pipe(
            v.array(FileShareConfigSchema),
            v.description(
              'File system shares on the instance. For this version, only a single file share is supported.',
            ),
          ),
        ),
        kmsKeyName: v.optional(
          v.pipe(v.string(), v.description('KMS key name used for data encryption.')),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Resource labels to represent user provided metadata.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the instance, in the format `projects/{project}/locations/{location}/instances/{instance}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        networks: v.optional(
          v.pipe(
            v.array(NetworkConfigSchema),
            v.description(
              'VPC networks to which the instance is connected. For this version, only a single network is supported.',
            ),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'CREATING',
              'READY',
              'REPAIRING',
              'DELETING',
              'ERROR',
              'RESTORING',
              'SUSPENDED',
              'SUSPENDING',
              'RESUMING',
              'REVERTING',
            ]),
            v.description('Output only. The instance state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        statusMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Additional information about the instance state, if available.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        suspensionReasons: v.optional(
          v.pipe(
            v.array(v.picklist(['SUSPENSION_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE'])),
            v.description(
              'Output only. Field indicates all the reasons the instance is in "SUSPENDED" state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tier: v.optional(
          v.pipe(
            v.picklist([
              'TIER_UNSPECIFIED',
              'STANDARD',
              'PREMIUM',
              'BASIC_HDD',
              'BASIC_SSD',
              'HIGH_SCALE_SSD',
              'ENTERPRISE',
            ]),
            v.description('The service tier of the instance.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSnapshots: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSnapshots: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        snapshotId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the snapshot was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
            ),
          ),
        ),
        filesystemUsedBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Resource labels to represent user provided metadata.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the snapshot, in the format `projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING']),
            v.description('Output only. The snapshot state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
