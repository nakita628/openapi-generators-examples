import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BackendMetastoreSchema,
  DatabaseDumpSchema,
  EmptySchema,
  EncryptionConfigSchema,
  HiveMetastoreConfigSchema,
  ListBackupsResponseSchema,
  ListFederationsResponseSchema,
  ListLocationsResponseSchema,
  ListMetadataImportsResponseSchema,
  ListOperationsResponseSchema,
  ListServicesResponseSchema,
  MaintenanceWindowSchema,
  MetadataImportSchema,
  MetadataIntegrationSchema,
  MetadataManagementActivitySchema,
  NetworkConfigSchema,
  OperationSchema,
  PolicySchema,
  RemoveIamPolicyResponseSchema,
  ScalingConfigSchema,
  ServiceSchema,
  TelemetryConfigSchema,
  TestIamPermissionsResponseSchema,
} from './components'

export const contract = {
  getV1betaName: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Gets details of a single import.',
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
    .output(MetadataImportSchema),
  deleteV1betaName: oc
    .route({
      method: 'DELETE',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Deletes a single backup.',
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
        requestId: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1betaName: oc
    .route({
      method: 'PATCH',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description:
        'Updates a single import. Only the description field of MetadataImport is supported to be updated.',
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
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metadata import was started.',
            readOnly: true,
          })
          .exactOptional(),
        databaseDump: DatabaseDumpSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the metadata import.' })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metadata import finished.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'UPDATING', 'FAILED'])
          .meta({
            description: 'Output only. The current state of the metadata import.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metadata import was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaNameLocations: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}/locations',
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
  getV1betaNameOperations: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns UNIMPLEMENTED.",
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
  postV1betaNameCancel: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns google.rpc.Code.UNIMPLEMENTED. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.",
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
  getV1betaParentBackups: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/backups',
      tags: ['projects'],
      description: 'Lists backups in a service.',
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
  postV1betaParentBackups: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/backups',
      tags: ['projects'],
      description: 'Creates a new backup in a given project and location.',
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
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the backup was started.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the backup.' })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description: 'Output only. The time when the backup finished creating.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The relative resource name of the backup, in the following form:projects/{project_number}/locations/{location_id}/services/{service_id}/backups/{backup_id}',
          })
          .exactOptional(),
        restoringServices: z
          .array(z.string())
          .meta({
            description: 'Output only. Services that are restoring from the backup.',
            readOnly: true,
          })
          .exactOptional(),
        serviceRevision: ServiceSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'DELETING', 'ACTIVE', 'FAILED', 'RESTORING'])
          .meta({ description: 'Output only. The current state of the backup.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentFederations: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/federations',
      tags: ['projects'],
      description: 'Lists federations in a project and location.',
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
    .output(ListFederationsResponseSchema),
  postV1betaParentFederations: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/federations',
      tags: ['projects'],
      description: 'Creates a metastore federation in a project and location.',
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
        federationId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        backendMetastores: z
          .record(z.string(), BackendMetastoreSchema)
          .meta({
            description:
              'A map from BackendMetastore rank to BackendMetastores from which the federation service serves metadata at query time. The map key represents the order in which BackendMetastores should be evaluated to resolve database names at query time and should be greater than or equal to zero. A BackendMetastore with a lower number will be evaluated before a BackendMetastore with a higher number.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metastore federation was created.',
            readOnly: true,
          })
          .exactOptional(),
        endpointUri: z
          .string()
          .meta({ description: 'Output only. The federation endpoint.', readOnly: true })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User-defined labels for the metastore federation.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The relative resource name of the federation, of the form: projects/{project_number}/locations/{location_id}/federations/{federation_id}`.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'ERROR'])
          .meta({
            description: 'Output only. The current state of the federation.',
            readOnly: true,
          })
          .exactOptional(),
        stateMessage: z
          .string()
          .meta({
            description:
              'Output only. Additional information about the current state of the metastore federation, if available.',
            readOnly: true,
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. The globally unique resource identifier of the metastore federation.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metastore federation was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'Immutable. The Apache Hive metastore version of the federation. All backend metastore versions must be compatible with the federation version.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentMetadataImports: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/metadataImports',
      tags: ['projects'],
      description: 'Lists imports in a service.',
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
    .output(ListMetadataImportsResponseSchema),
  postV1betaParentMetadataImports: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/metadataImports',
      tags: ['projects'],
      description: 'Creates a new MetadataImport in a given project and location.',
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
        metadataImportId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metadata import was started.',
            readOnly: true,
          })
          .exactOptional(),
        databaseDump: DatabaseDumpSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the metadata import.' })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metadata import finished.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The relative resource name of the metadata import, of the form:projects/{project_number}/locations/{location_id}/services/{service_id}/metadataImports/{metadata_import_id}.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'UPDATING', 'FAILED'])
          .meta({
            description: 'Output only. The current state of the metadata import.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metadata import was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentServices: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/services',
      tags: ['projects'],
      description: 'Lists services in a project and location.',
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
    .output(ListServicesResponseSchema),
  postV1betaParentServices: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/services',
      tags: ['projects'],
      description: 'Creates a metastore service in a project and location.',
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
        requestId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        artifactGcsUri: z
          .string()
          .meta({
            description:
              'Output only. A Cloud Storage URI (starting with gs://) that specifies where artifacts related to the metastore service are stored.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metastore service was created.',
            readOnly: true,
          })
          .exactOptional(),
        databaseType: z
          .enum(['DATABASE_TYPE_UNSPECIFIED', 'MYSQL', 'SPANNER'])
          .meta({
            description: 'Immutable. The database type that the Metastore service stores its data.',
          })
          .exactOptional(),
        encryptionConfig: EncryptionConfigSchema.exactOptional(),
        endpointUri: z
          .string()
          .meta({
            description:
              'Output only. The URI of the endpoint used to access the metastore service.',
            readOnly: true,
          })
          .exactOptional(),
        hiveMetastoreConfig: HiveMetastoreConfigSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User-defined labels for the metastore service.' })
          .exactOptional(),
        maintenanceWindow: MaintenanceWindowSchema.exactOptional(),
        metadataIntegration: MetadataIntegrationSchema.exactOptional(),
        metadataManagementActivity: MetadataManagementActivitySchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The relative resource name of the metastore service, in the following format:projects/{project_number}/locations/{location_id}/services/{service_id}.',
          })
          .exactOptional(),
        network: z
          .string()
          .meta({
            description:
              'Immutable. The relative resource name of the VPC network on which the instance can be accessed. It is specified in the following form:projects/{project_number}/global/networks/{network_id}.',
          })
          .exactOptional(),
        networkConfig: NetworkConfigSchema.exactOptional(),
        port: z
          .int32()
          .meta({
            description: 'The TCP port at which the metastore service is reached. Default: 9083.',
          })
          .exactOptional(),
        releaseChannel: z
          .enum(['RELEASE_CHANNEL_UNSPECIFIED', 'CANARY', 'STABLE'])
          .meta({
            description:
              'Immutable. The release channel of the service. If unspecified, defaults to STABLE.',
          })
          .exactOptional(),
        scalingConfig: ScalingConfigSchema.exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'CREATING',
            'ACTIVE',
            'SUSPENDING',
            'SUSPENDED',
            'UPDATING',
            'DELETING',
            'ERROR',
          ])
          .meta({
            description: 'Output only. The current state of the metastore service.',
            readOnly: true,
          })
          .exactOptional(),
        stateMessage: z
          .string()
          .meta({
            description:
              'Output only. Additional information about the current state of the metastore service, if available.',
            readOnly: true,
          })
          .exactOptional(),
        telemetryConfig: TelemetryConfigSchema.exactOptional(),
        tier: z
          .enum(['TIER_UNSPECIFIED', 'DEVELOPER', 'ENTERPRISE'])
          .meta({ description: 'The tier of the service.' })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. The globally unique resource identifier of the metastore service.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the metastore service was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1beta/{resource}:getIamPolicy',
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
  postV1betaResourceRemoveIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta/{resource}:removeIamPolicy',
      tags: ['projects'],
      description: 'Removes the attached IAM policies for a resource',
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
        asynchronous: z
          .boolean()
          .meta({
            description:
              'Optional. Removes IAM policy attached to database or table asynchronously when it is set. The default is false.',
          })
          .exactOptional(),
      }),
    )
    .output(RemoveIamPolicyResponseSchema),
  postV1betaResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.',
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
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema),
  postV1betaResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1beta/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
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
              'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
  postV1betaServiceAlterLocation: oc
    .route({
      method: 'POST',
      path: '/v1beta/{service}:alterLocation',
      tags: ['projects'],
      description:
        'Alter metadata resource location. The metadata resource can be a database, table, or partition. This functionality only updates the parent directory for the respective metadata resource and does not transfer any existing data to the new location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        service: z.string(),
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
        locationUri: z
          .string()
          .meta({ description: 'Required. The new location URI for the metadata resource.' })
          .exactOptional(),
        resourceName: z
          .string()
          .meta({
            description:
              'Required. The relative metadata resource name in the following format.databases/{database_id} or databases/{database_id}/tables/{table_id} or databases/{database_id}/tables/{table_id}/partitions/{partition_id}',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1betaServiceExportMetadata: oc
    .route({
      method: 'POST',
      path: '/v1beta/{service}:exportMetadata',
      tags: ['projects'],
      description: 'Exports metadata from a service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        service: z.string(),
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
        databaseDumpType: z
          .enum(['TYPE_UNSPECIFIED', 'MYSQL', 'AVRO'])
          .meta({
            description:
              'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
          })
          .exactOptional(),
        destinationGcsFolder: z
          .string()
          .meta({
            description:
              'A Cloud Storage URI of a folder, in the format gs:///. A sub-folder containing exported files will be created below it.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1betaServiceMoveTableToDatabase: oc
    .route({
      method: 'POST',
      path: '/v1beta/{service}:moveTableToDatabase',
      tags: ['projects'],
      description: 'Move a table to another database.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        service: z.string(),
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
        dbName: z
          .string()
          .meta({ description: 'Required. The name of the database where the table resides.' })
          .exactOptional(),
        destinationDbName: z
          .string()
          .meta({
            description: 'Required. The name of the database where the table should be moved.',
          })
          .exactOptional(),
        tableName: z
          .string()
          .meta({ description: 'Required. The name of the table to be moved.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1betaServiceQueryMetadata: oc
    .route({
      method: 'POST',
      path: '/v1beta/{service}:queryMetadata',
      tags: ['projects'],
      description: 'Query DPMS metadata.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        service: z.string(),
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
        query: z
          .string()
          .meta({
            description:
              'Required. A read-only SQL query to execute against the metadata database. The query cannot change or mutate the data.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1betaServiceRestore: oc
    .route({
      method: 'POST',
      path: '/v1beta/{service}:restore',
      tags: ['projects'],
      description: 'Restores a service from a backup.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        service: z.string(),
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
              'Required. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
          })
          .exactOptional(),
        restoreType: z
          .enum(['RESTORE_TYPE_UNSPECIFIED', 'FULL', 'METADATA_ONLY'])
          .meta({
            description:
              'Optional. The type of restore. If unspecified, defaults to METADATA_ONLY.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
}
