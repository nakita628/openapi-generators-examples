import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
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
    .output(OperationSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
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
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Updates the settings of a specific snapshot.',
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
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the snapshot was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
          })
          .exactOptional(),
        filesystemUsedBytes: z
          .string()
          .meta({
            description:
              'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Resource labels to represent user provided metadata.' })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING'])
          .meta({ description: 'Output only. The snapshot state.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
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
        includeUnrevealedLocations: z.stringbool().exactOptional(),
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
    .output(ListOperationsResponseSchema),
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
  postV1NameRestore: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:restore',
      tags: ['projects'],
      description:
        "Restores an existing instance's file share from a backup. The capacity of the instance needs to be equal to or larger than the capacity of the backup (and also equal to or larger than the minimum capacity of the tier).",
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
        fileShare: z
          .string()
          .meta({
            description:
              'Required. Name of the file share in the Filestore instance that the backup is being restored to.',
          })
          .exactOptional(),
        sourceBackup: z
          .string()
          .meta({
            description:
              'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1NameRevert: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:revert',
      tags: ['projects'],
      description: "Revert an existing instance's file system to a specified snapshot.",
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
        targetSnapshotId: z
          .string()
          .meta({
            description:
              "Required. The snapshot resource ID, in the format 'my-snapshot', where the specified ID is the {snapshot_id} of the fully qualified name like projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ParentBackups: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/backups',
      tags: ['projects'],
      description:
        'Lists all backups in a project for either a specified location or for all locations.',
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
      description: 'Creates a backup.',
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
        capacityGb: z
          .string()
          .meta({
            description:
              'Output only. Capacity of the source file share when the backup was created.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the backup was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.',
          })
          .exactOptional(),
        downloadBytes: z
          .string()
          .meta({
            description:
              'Output only. Amount of bytes that will be downloaded if the backup is restored. This may be different than storage bytes, since sequential backups of the same disk will share storage.',
            readOnly: true,
          })
          .exactOptional(),
        kmsKey: z
          .string()
          .meta({ description: 'Immutable. KMS key name used for data encryption.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Resource labels to represent user provided metadata.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
            readOnly: true,
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
          .exactOptional(),
        sourceFileShare: z
          .string()
          .meta({
            description:
              'Name of the file share in the source Filestore instance that the backup is created from.',
          })
          .exactOptional(),
        sourceInstance: z
          .string()
          .meta({
            description:
              'The resource name of the source Filestore instance, in the format `projects/{project_number}/locations/{location_id}/instances/{instance_id}`, used to create this backup.',
          })
          .exactOptional(),
        sourceInstanceTier: z
          .enum([
            'TIER_UNSPECIFIED',
            'STANDARD',
            'PREMIUM',
            'BASIC_HDD',
            'BASIC_SSD',
            'HIGH_SCALE_SSD',
            'ENTERPRISE',
          ])
          .meta({
            description:
              'Output only. The service tier of the source Filestore instance that this backup is created from.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'FINALIZING', 'READY', 'DELETING', 'INVALID'])
          .meta({ description: 'Output only. The backup state.', readOnly: true })
          .exactOptional(),
        storageBytes: z
          .string()
          .meta({
            description:
              'Output only. The size of the storage used by the backup. As backups share storage, this number is expected to change with backup creation/deletion.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ParentInstances: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/instances',
      tags: ['projects'],
      description:
        'Lists all instances in a project for either a specified location or for all locations.',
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
    .output(ListInstancesResponseSchema),
  postV1ParentInstances: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/instances',
      tags: ['projects'],
      description:
        'Creates an instance. When creating from a backup, the capacity of the new instance needs to be equal to or larger than the capacity of the backup (and also equal to or larger than the minimum capacity of the tier).',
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
        instanceId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the instance was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the instance (2048 characters or less).' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Server-specified ETag for the instance resource to prevent simultaneous updates from overwriting each other.',
          })
          .exactOptional(),
        fileShares: z
          .array(FileShareConfigSchema)
          .meta({
            description:
              'File system shares on the instance. For this version, only a single file share is supported.',
          })
          .exactOptional(),
        kmsKeyName: z
          .string()
          .meta({ description: 'KMS key name used for data encryption.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Resource labels to represent user provided metadata.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the instance, in the format `projects/{project}/locations/{location}/instances/{instance}`.',
            readOnly: true,
          })
          .exactOptional(),
        networks: z
          .array(NetworkConfigSchema)
          .meta({
            description:
              'VPC networks to which the instance is connected. For this version, only a single network is supported.',
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
          .exactOptional(),
        state: z
          .enum([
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
          ])
          .meta({ description: 'Output only. The instance state.', readOnly: true })
          .exactOptional(),
        statusMessage: z
          .string()
          .meta({
            description:
              'Output only. Additional information about the instance state, if available.',
            readOnly: true,
          })
          .exactOptional(),
        suspensionReasons: z
          .array(z.enum(['SUSPENSION_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE']))
          .meta({
            description:
              'Output only. Field indicates all the reasons the instance is in "SUSPENDED" state.',
            readOnly: true,
          })
          .exactOptional(),
        tier: z
          .enum([
            'TIER_UNSPECIFIED',
            'STANDARD',
            'PREMIUM',
            'BASIC_HDD',
            'BASIC_SSD',
            'HIGH_SCALE_SSD',
            'ENTERPRISE',
          ])
          .meta({ description: 'The service tier of the instance.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ParentSnapshots: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/snapshots',
      tags: ['projects'],
      description:
        'Lists all snapshots in a project for either a specified location or for all locations.',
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
    .output(ListSnapshotsResponseSchema),
  postV1ParentSnapshots: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/snapshots',
      tags: ['projects'],
      description: 'Creates a snapshot.',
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
        snapshotId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the snapshot was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
          })
          .exactOptional(),
        filesystemUsedBytes: z
          .string()
          .meta({
            description:
              'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Resource labels to represent user provided metadata.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the snapshot, in the format `projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}`.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'DELETING'])
          .meta({ description: 'Output only. The snapshot state.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
}
