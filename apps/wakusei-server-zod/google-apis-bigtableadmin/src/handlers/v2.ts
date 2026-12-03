import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AppProfileSchema,
  CheckConsistencyResponseSchema,
  ClusterConfigSchema,
  ClusterSchema,
  ClusterStateSchema,
  ColumnFamilySchema,
  EmptySchema,
  EncryptionConfigSchema,
  EncryptionInfoSchema,
  GenerateConsistencyTokenResponseSchema,
  GetPolicyOptionsSchema,
  InstanceSchema,
  ListAppProfilesResponseSchema,
  ListBackupsResponseSchema,
  ListClustersResponseSchema,
  ListHotTabletsResponseSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListTablesResponseSchema,
  LocationSchema,
  ModificationSchema,
  MultiClusterRoutingUseAnySchema,
  OperationSchema,
  PolicySchema,
  RestoreInfoSchema,
  SingleClusterRoutingSchema,
  SplitSchema,
  TableSchema,
  TableStatsSchema,
  TestIamPermissionsResponseSchema,
} from '../components'

export const getV2Name = os
  .route({
    method: 'GET',
    path: '/v2/{name}',
    tags: ['projects'],
    description: 'Gets information about a location.',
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
      view: z
        .enum([
          'VIEW_UNSPECIFIED',
          'NAME_ONLY',
          'SCHEMA_VIEW',
          'REPLICATION_VIEW',
          'ENCRYPTION_VIEW',
          'STATS_VIEW',
          'FULL',
        ])
        .exactOptional(),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2Name = os
  .route({
    method: 'PUT',
    path: '/v2/{name}',
    tags: ['projects'],
    description:
      'Updates a cluster within an instance. Note that UpdateCluster does not support updating cluster_config.cluster_autoscaling_config. In order to update it, you must use PartialUpdateCluster.',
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
      clusterConfig: ClusterConfigSchema.exactOptional(),
      defaultStorageType: z
        .enum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'])
        .meta({
          description:
            "Immutable. The type of storage used by this cluster to serve its parent instance's tables, unless explicitly overridden.",
        })
        .exactOptional(),
      encryptionConfig: EncryptionConfigSchema.exactOptional(),
      location: z
        .string()
        .meta({
          description:
            "Immutable. The location where this cluster's nodes and storage reside. For best performance, clients should be located as close as possible to this cluster. Currently only zones are supported, so values should be of the form `projects/{project}/locations/{zone}`.",
        })
        .exactOptional(),
      serveNodes: z
        .int32()
        .meta({
          description:
            'The number of nodes allocated to this cluster. More nodes enable higher throughput and more consistent performance.',
        })
        .exactOptional(),
      state: z
        .enum(['STATE_NOT_KNOWN', 'READY', 'CREATING', 'RESIZING', 'DISABLED'])
        .meta({ description: 'Output only. The current state of the cluster.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2Name = os
  .route({
    method: 'DELETE',
    path: '/v2/{name}',
    tags: ['projects'],
    description: 'Permanently deletes a specified table and all of its data.',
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
      ignoreWarnings: z.stringbool().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2Name = os
  .route({
    method: 'PATCH',
    path: '/v2/{name}',
    tags: ['projects'],
    description: 'Updates a specified table.',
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
      clusterStates: z
        .record(z.string(), ClusterStateSchema)
        .meta({
          description:
            'Output only. Map from cluster ID to per-cluster table state. If it could not be determined whether or not the table has data in a particular cluster (for example, if its zone is unavailable), then there will be an entry for the cluster with UNKNOWN `replication_status`. Views: `REPLICATION_VIEW`, `ENCRYPTION_VIEW`, `FULL`',
          readOnly: true,
        })
        .exactOptional(),
      columnFamilies: z
        .record(z.string(), ColumnFamilySchema)
        .meta({
          description:
            'The column families configured for this table, mapped by column family ID. Views: `SCHEMA_VIEW`, `STATS_VIEW`, `FULL`',
        })
        .exactOptional(),
      deletionProtection: z
        .boolean()
        .meta({
          description:
            'Set to true to make the table protected against data loss. i.e. deleting the following resources through Admin APIs are prohibited: * The table. * The column families in the table. * The instance containing the table. Note one can still delete the data stored in the table through Data APIs.',
        })
        .exactOptional(),
      granularity: z
        .enum(['TIMESTAMP_GRANULARITY_UNSPECIFIED', 'MILLIS'])
        .meta({
          description:
            'Immutable. The granularity (i.e. `MILLIS`) at which timestamps are stored in this table. Timestamps not matching the granularity will be rejected. If unspecified at creation time, the value will be set to `MILLIS`. Views: `SCHEMA_VIEW`, `FULL`.',
        })
        .exactOptional(),
      restoreInfo: RestoreInfoSchema.exactOptional(),
      stats: TableStatsSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2NameLocations = os
  .route({
    method: 'GET',
    path: '/v2/{name}/locations',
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2NameOperations = os
  .route({
    method: 'GET',
    path: '/v2/{name}/operations',
    tags: ['operations'],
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameCancel = os
  .route({
    method: 'POST',
    path: '/v2/{name}:cancel',
    tags: ['operations'],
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameCheckConsistency = os
  .route({
    method: 'POST',
    path: '/v2/{name}:checkConsistency',
    tags: ['projects'],
    description:
      'Checks replication consistency based on a consistency token, that is, if replication has caught up based on the conditions specified in the token and the check request.',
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
      consistencyToken: z
        .string()
        .meta({
          description: 'Required. The token created using GenerateConsistencyToken for the Table.',
        })
        .exactOptional(),
    }),
  )
  .output(CheckConsistencyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameDropRowRange = os
  .route({
    method: 'POST',
    path: '/v2/{name}:dropRowRange',
    tags: ['projects'],
    description:
      'Permanently drop/delete a row range from a specified table. The request can specify whether to delete all rows in a table, or only those that match a particular prefix.',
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
      deleteAllDataFromTable: z
        .boolean()
        .meta({ description: 'Delete all rows in the table. Setting this to false is a no-op.' })
        .exactOptional(),
      rowKeyPrefix: z
        .string()
        .meta({
          description:
            'Delete all rows that start with this row key prefix. Prefix cannot be zero length.',
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameGenerateConsistencyToken = os
  .route({
    method: 'POST',
    path: '/v2/{name}:generateConsistencyToken',
    tags: ['projects'],
    description:
      'Generates a consistency token for a Table, which can be used in CheckConsistency to check whether mutations to the table that finished before this call started have been replicated. The tokens will be available for 90 days.',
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
  .output(GenerateConsistencyTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameModifyColumnFamilies = os
  .route({
    method: 'POST',
    path: '/v2/{name}:modifyColumnFamilies',
    tags: ['projects'],
    description:
      'Performs a series of column family modifications on the specified table. Either all or none of the modifications will occur before this method returns, but data requests received prior to that point may see a table where only some modifications have taken effect.',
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
      modifications: z
        .array(ModificationSchema)
        .meta({
          description:
            "Required. Modifications to be atomically applied to the specified table's families. Entries are applied in order, meaning that earlier modifications can be masked by later ones (in the case of repeated updates to the same family, for example).",
        })
        .exactOptional(),
    }),
  )
  .output(TableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameUndelete = os
  .route({
    method: 'POST',
    path: '/v2/{name}:undelete',
    tags: ['projects'],
    description: 'Restores a specified table which was accidentally deleted.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentAppProfiles = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/appProfiles',
    tags: ['projects'],
    description: 'Lists information about app profiles in an instance.',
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListAppProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentAppProfiles = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/appProfiles',
    tags: ['projects'],
    description: 'Creates an app profile within an instance.',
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
      appProfileId: z.string().exactOptional(),
      ignoreWarnings: z.stringbool().exactOptional(),
      description: z
        .string()
        .meta({ description: 'Long form description of the use case for this AppProfile.' })
        .exactOptional(),
      etag: z
        .string()
        .meta({
          description:
            'Strongly validated etag for optimistic concurrency control. Preserve the value returned from `GetAppProfile` when calling `UpdateAppProfile` to fail the request if there has been a modification in the mean time. The `update_mask` of the request need not include `etag` for this protection to apply. See [Wikipedia](https://en.wikipedia.org/wiki/HTTP_ETag) and [RFC 7232](https://tools.ietf.org/html/rfc7232#section-2.3) for more details.',
        })
        .exactOptional(),
      multiClusterRoutingUseAny: MultiClusterRoutingUseAnySchema.exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The unique name of the app profile. Values are of the form `projects/{project}/instances/{instance}/appProfiles/_a-zA-Z0-9*`.',
        })
        .exactOptional(),
      singleClusterRouting: SingleClusterRoutingSchema.exactOptional(),
    }),
  )
  .output(AppProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentBackups = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/backups',
    tags: ['projects'],
    description: 'Lists Cloud Bigtable backups. Returns both completed and pending backups.',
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListBackupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentBackups = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/backups',
    tags: ['projects'],
    description:
      'Starts creating a new Cloud Bigtable Backup. The returned backup long-running operation can be used to track creation of the backup. The metadata field type is CreateBackupMetadata. The response field type is Backup, if successful. Cancelling the returned operation will stop the creation and delete the backup.',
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
      encryptionInfo: EncryptionInfoSchema.exactOptional(),
      endTime: z
        .string()
        .meta({
          description:
            'Output only. `end_time` is the time that the backup was finished. The row data in the backup will be no newer than this timestamp.',
          readOnly: true,
        })
        .exactOptional(),
      expireTime: z
        .string()
        .meta({
          description:
            'Required. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'A globally unique identifier for the backup which cannot be changed. Values are of the form `projects/{project}/instances/{instance}/clusters/{cluster}/ backups/_a-zA-Z0-9*` The final segment of the name must be between 1 and 50 characters in length. The backup is stored in the cluster identified by the prefix of the backup name of the form `projects/{project}/instances/{instance}/clusters/{cluster}`.',
        })
        .exactOptional(),
      sizeBytes: z
        .string()
        .meta({ description: 'Output only. Size of the backup in bytes.', readOnly: true })
        .exactOptional(),
      sourceBackup: z
        .string()
        .meta({
          description:
            'Output only. Name of the backup from which this backup was copied. If a backup is not created by copying a backup, this field will be empty. Values are of the form: projects//instances//backups/.',
          readOnly: true,
        })
        .exactOptional(),
      sourceTable: z
        .string()
        .meta({
          description:
            'Required. Immutable. Name of the table from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects/{project}/instances/{instance}/tables/{source_table}`.',
        })
        .exactOptional(),
      startTime: z
        .string()
        .meta({
          description:
            'Output only. `start_time` is the time that the backup was started (i.e. approximately the time the CreateBackup request is received). The row data in this backup will be no older than this timestamp.',
          readOnly: true,
        })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY'])
        .meta({ description: 'Output only. The current state of the backup.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentBackupsCopy = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/backups:copy',
    tags: ['projects'],
    description:
      'Copy a Cloud Bigtable backup to a new backup in the destination cluster located in the destination instance and project.',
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
      backupId: z
        .string()
        .meta({
          description:
            'Required. The id of the new backup. The `backup_id` along with `parent` are combined as {parent}/backups/{backup_id} to create the full backup name, of the form: `projects/{project}/instances/{instance}/clusters/{cluster}/backups/{backup_id}`. This string must be between 1 and 50 characters in length and match the regex _a-zA-Z0-9*.',
        })
        .exactOptional(),
      expireTime: z
        .string()
        .meta({
          description:
            'Required. Required. The expiration time of the copied backup with microsecond granularity that must be at least 6 hours and at most 30 days from the time the request is received. Once the `expire_time` has passed, Cloud Bigtable will delete the backup and free the resources used by the backup.',
        })
        .exactOptional(),
      sourceBackup: z
        .string()
        .meta({
          description:
            'Required. The source backup to be copied from. The source backup needs to be in READY state for it to be copied. Copying a copied backup is not allowed. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//clusters//backups/`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentClusters = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/clusters',
    tags: ['projects'],
    description: 'Lists information about clusters in an instance.',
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
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentClusters = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/clusters',
    tags: ['projects'],
    description:
      'Creates a cluster within an instance. Note that exactly one of Cluster.serve_nodes and Cluster.cluster_config.cluster_autoscaling_config can be set. If serve_nodes is set to non-zero, then the cluster is manually scaled. If cluster_config.cluster_autoscaling_config is non-empty, then autoscaling is enabled.',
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
      clusterId: z.string().exactOptional(),
      clusterConfig: ClusterConfigSchema.exactOptional(),
      defaultStorageType: z
        .enum(['STORAGE_TYPE_UNSPECIFIED', 'SSD', 'HDD'])
        .meta({
          description:
            "Immutable. The type of storage used by this cluster to serve its parent instance's tables, unless explicitly overridden.",
        })
        .exactOptional(),
      encryptionConfig: EncryptionConfigSchema.exactOptional(),
      location: z
        .string()
        .meta({
          description:
            "Immutable. The location where this cluster's nodes and storage reside. For best performance, clients should be located as close as possible to this cluster. Currently only zones are supported, so values should be of the form `projects/{project}/locations/{zone}`.",
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The unique name of the cluster. Values are of the form `projects/{project}/instances/{instance}/clusters/a-z*`.',
        })
        .exactOptional(),
      serveNodes: z
        .int32()
        .meta({
          description:
            'The number of nodes allocated to this cluster. More nodes enable higher throughput and more consistent performance.',
        })
        .exactOptional(),
      state: z
        .enum(['STATE_NOT_KNOWN', 'READY', 'CREATING', 'RESIZING', 'DISABLED'])
        .meta({ description: 'Output only. The current state of the cluster.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentHotTablets = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/hotTablets',
    tags: ['projects'],
    description:
      'Lists hot tablets in a cluster, within the time range provided. Hot tablets are ordered based on CPU usage.',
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
      endTime: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      startTime: z.string().exactOptional(),
    }),
  )
  .output(ListHotTabletsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentInstances = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/instances',
    tags: ['projects'],
    description: 'Lists information about instances in a project.',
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
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentInstances = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/instances',
    tags: ['projects'],
    description:
      'Create an instance within a project. Note that exactly one of Cluster.serve_nodes and Cluster.cluster_config.cluster_autoscaling_config can be set. If serve_nodes is set to non-zero, then the cluster is manually scaled. If cluster_config.cluster_autoscaling_config is non-empty, then autoscaling is enabled.',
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
      clusters: z
        .record(z.string(), ClusterSchema)
        .meta({
          description:
            'Required. The clusters to be created within the instance, mapped by desired cluster ID, e.g., just `mycluster` rather than `projects/myproject/instances/myinstance/clusters/mycluster`. Fields marked `OutputOnly` must be left blank.',
        })
        .exactOptional(),
      instance: InstanceSchema.exactOptional(),
      instanceId: z
        .string()
        .meta({
          description:
            'Required. The ID to be used when referring to the new instance within its project, e.g., just `myinstance` rather than `projects/myproject/instances/myinstance`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentTables = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/tables',
    tags: ['projects'],
    description: 'Lists all tables served from a specified instance.',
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      view: z
        .enum([
          'VIEW_UNSPECIFIED',
          'NAME_ONLY',
          'SCHEMA_VIEW',
          'REPLICATION_VIEW',
          'ENCRYPTION_VIEW',
          'STATS_VIEW',
          'FULL',
        ])
        .exactOptional(),
    }),
  )
  .output(ListTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentTables = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/tables',
    tags: ['projects'],
    description:
      'Creates a new table in the specified instance. The table can be created with a full set of initial column families, specified in the request.',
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
      initialSplits: z
        .array(SplitSchema)
        .meta({
          description:
            'The optional list of row keys that will be used to initially split the table into several tablets (tablets are similar to HBase regions). Given two split keys, `s1` and `s2`, three tablets will be created, spanning the key ranges: `[, s1), [s1, s2), [s2, )`. Example: * Row keys := `["a", "apple", "custom", "customer_1", "customer_2",` `"other", "zz"]` * initial_split_keys := `["apple", "customer_1", "customer_2", "other"]` * Key assignment: - Tablet 1 `[, apple) => {"a"}.` - Tablet 2 `[apple, customer_1) => {"apple", "custom"}.` - Tablet 3 `[customer_1, customer_2) => {"customer_1"}.` - Tablet 4 `[customer_2, other) => {"customer_2"}.` - Tablet 5 `[other, ) => {"other", "zz"}.`',
        })
        .exactOptional(),
      table: TableSchema.exactOptional(),
      tableId: z
        .string()
        .meta({
          description:
            'Required. The name by which the new table should be referred to within the parent instance, e.g., `foobar` rather than `{parent}/tables/foobar`. Maximum 50 characters.',
        })
        .exactOptional(),
    }),
  )
  .output(TableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentTablesRestore = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/tables:restore',
    tags: ['projects'],
    description:
      'Create a new table by restoring from a completed backup. The returned table long-running operation can be used to track the progress of the operation, and to cancel it. The metadata field type is RestoreTableMetadata. The response type is Table, if successful.',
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
      backup: z
        .string()
        .meta({
          description:
            'Name of the backup from which to restore. Values are of the form `projects//instances//clusters//backups/`.',
        })
        .exactOptional(),
      tableId: z
        .string()
        .meta({
          description:
            'Required. The id of the table to create and restore to. This table must not already exist. The `table_id` appended to `parent` forms the full table name of the form `projects//instances//tables/`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ResourceGetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v2/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a Table resource. Returns an empty policy if the resource exists but does not have a policy set.',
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
      options: GetPolicyOptionsSchema.exactOptional(),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v2/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy on a Table resource. Replaces any existing policy.',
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
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v2/{resource}:testIamPermissions',
    tags: ['projects'],
    description: 'Returns permissions that the caller has on the specified table resource.',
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
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
