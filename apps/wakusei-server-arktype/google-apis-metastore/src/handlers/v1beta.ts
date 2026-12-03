import { os } from '@orpc/server'
import { type } from 'arktype'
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
} from '../components'

export const getV1betaName = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Gets details of a single import.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(MetadataImportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1betaName = os
  .route({
    method: 'DELETE',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Deletes a single backup.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1betaName = os
  .route({
    method: 'PATCH',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description:
      'Updates a single import. Only the description field of MetadataImport is supported to be updated.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string'),
      'updateMask?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time when the metadata import was started.',
      ),
      'databaseDump?': DatabaseDumpSchema,
      'description?': type('string').describe('The description of the metadata import.'),
      'endTime?': type('string').describe(
        'Output only. The time when the metadata import finished.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED' | 'UPDATING' | 'FAILED'",
      ).describe('Output only. The current state of the metadata import.'),
      'updateTime?': type('string').describe(
        'Output only. The time when the metadata import was last updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaNameLocations = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaNameOperations = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns UNIMPLEMENTED.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaNameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns google.rpc.Code.UNIMPLEMENTED. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentBackups = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/backups',
    tags: ['projects'],
    description: 'Lists backups in a service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListBackupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentBackups = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/backups',
    tags: ['projects'],
    description: 'Creates a new backup in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'backupId?': type('string'),
      'requestId?': type('string'),
      'createTime?': type('string').describe('Output only. The time when the backup was started.'),
      'description?': type('string').describe('The description of the backup.'),
      'endTime?': type('string').describe(
        'Output only. The time when the backup finished creating.',
      ),
      'name?': type('string').describe(
        'Immutable. The relative resource name of the backup, in the following form:projects/{project_number}/locations/{location_id}/services/{service_id}/backups/{backup_id}',
      ),
      'restoringServices?': type('string[]').describe(
        'Output only. Services that are restoring from the backup.',
      ),
      'serviceRevision?': ServiceSchema,
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'DELETING' | 'ACTIVE' | 'FAILED' | 'RESTORING'",
      ).describe('Output only. The current state of the backup.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentFederations = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/federations',
    tags: ['projects'],
    description: 'Lists federations in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListFederationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentFederations = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/federations',
    tags: ['projects'],
    description: 'Creates a metastore federation in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'federationId?': type('string'),
      'requestId?': type('string'),
      'backendMetastores?': type({ '[string]': BackendMetastoreSchema }).describe(
        'A map from BackendMetastore rank to BackendMetastores from which the federation service serves metadata at query time. The map key represents the order in which BackendMetastores should be evaluated to resolve database names at query time and should be greater than or equal to zero. A BackendMetastore with a lower number will be evaluated before a BackendMetastore with a higher number.',
      ),
      'createTime?': type('string').describe(
        'Output only. The time when the metastore federation was created.',
      ),
      'endpointUri?': type('string').describe('Output only. The federation endpoint.'),
      'labels?': type({ '[string]': 'string' }).describe(
        'User-defined labels for the metastore federation.',
      ),
      'name?': type('string').describe(
        'Immutable. The relative resource name of the federation, of the form: projects/{project_number}/locations/{location_id}/federations/{federation_id}`.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'ERROR'",
      ).describe('Output only. The current state of the federation.'),
      'stateMessage?': type('string').describe(
        'Output only. Additional information about the current state of the metastore federation, if available.',
      ),
      'uid?': type('string').describe(
        'Output only. The globally unique resource identifier of the metastore federation.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The time when the metastore federation was last updated.',
      ),
      'version?': type('string').describe(
        'Immutable. The Apache Hive metastore version of the federation. All backend metastore versions must be compatible with the federation version.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentMetadataImports = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/metadataImports',
    tags: ['projects'],
    description: 'Lists imports in a service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListMetadataImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentMetadataImports = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/metadataImports',
    tags: ['projects'],
    description: 'Creates a new MetadataImport in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'metadataImportId?': type('string'),
      'requestId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time when the metadata import was started.',
      ),
      'databaseDump?': DatabaseDumpSchema,
      'description?': type('string').describe('The description of the metadata import.'),
      'endTime?': type('string').describe(
        'Output only. The time when the metadata import finished.',
      ),
      'name?': type('string').describe(
        'Immutable. The relative resource name of the metadata import, of the form:projects/{project_number}/locations/{location_id}/services/{service_id}/metadataImports/{metadata_import_id}.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED' | 'UPDATING' | 'FAILED'",
      ).describe('Output only. The current state of the metadata import.'),
      'updateTime?': type('string').describe(
        'Output only. The time when the metadata import was last updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentServices = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/services',
    tags: ['projects'],
    description: 'Lists services in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentServices = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/services',
    tags: ['projects'],
    description: 'Creates a metastore service in a project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string'),
      'serviceId?': type('string'),
      'artifactGcsUri?': type('string').describe(
        'Output only. A Cloud Storage URI (starting with gs://) that specifies where artifacts related to the metastore service are stored.',
      ),
      'createTime?': type('string').describe(
        'Output only. The time when the metastore service was created.',
      ),
      'databaseType?': type("'DATABASE_TYPE_UNSPECIFIED' | 'MYSQL' | 'SPANNER'").describe(
        'Immutable. The database type that the Metastore service stores its data.',
      ),
      'encryptionConfig?': EncryptionConfigSchema,
      'endpointUri?': type('string').describe(
        'Output only. The URI of the endpoint used to access the metastore service.',
      ),
      'hiveMetastoreConfig?': HiveMetastoreConfigSchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'User-defined labels for the metastore service.',
      ),
      'maintenanceWindow?': MaintenanceWindowSchema,
      'metadataIntegration?': MetadataIntegrationSchema,
      'metadataManagementActivity?': MetadataManagementActivitySchema,
      'name?': type('string').describe(
        'Immutable. The relative resource name of the metastore service, in the following format:projects/{project_number}/locations/{location_id}/services/{service_id}.',
      ),
      'network?': type('string').describe(
        'Immutable. The relative resource name of the VPC network on which the instance can be accessed. It is specified in the following form:projects/{project_number}/global/networks/{network_id}.',
      ),
      'networkConfig?': NetworkConfigSchema,
      'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The TCP port at which the metastore service is reached. Default: 9083.',
      ),
      'releaseChannel?': type("'RELEASE_CHANNEL_UNSPECIFIED' | 'CANARY' | 'STABLE'").describe(
        'Immutable. The release channel of the service. If unspecified, defaults to STABLE.',
      ),
      'scalingConfig?': ScalingConfigSchema,
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'SUSPENDING' | 'SUSPENDED' | 'UPDATING' | 'DELETING' | 'ERROR'",
      ).describe('Output only. The current state of the metastore service.'),
      'stateMessage?': type('string').describe(
        'Output only. Additional information about the current state of the metastore service, if available.',
      ),
      'telemetryConfig?': TelemetryConfigSchema,
      'tier?': type("'TIER_UNSPECIFIED' | 'DEVELOPER' | 'ENTERPRISE'").describe(
        'The tier of the service.',
      ),
      'uid?': type('string').describe(
        'Output only. The globally unique resource identifier of the metastore service.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The time when the metastore service was last updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1beta/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaResourceRemoveIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta/{resource}:removeIamPolicy',
    tags: ['projects'],
    description: 'Removes the attached IAM policies for a resource',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'asynchronous?': type('boolean').describe(
        'Optional. Removes IAM policy attached to database or table asynchronously when it is set. The default is false.',
      ),
    }),
  )
  .output(RemoveIamPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'policy?': PolicySchema,
      'updateMask?': type('string').describe(
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
      ),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1beta/{resource}:testIamPermissions',
    tags: ['projects'],
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'permissions?': type('string[]').describe(
        'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
      ),
    }),
  )
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaServiceAlterLocation = os
  .route({
    method: 'POST',
    path: '/v1beta/{service}:alterLocation',
    tags: ['projects'],
    description:
      'Alter metadata resource location. The metadata resource can be a database, table, or partition. This functionality only updates the parent directory for the respective metadata resource and does not transfer any existing data to the new location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      service: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'locationUri?': type('string').describe(
        'Required. The new location URI for the metadata resource.',
      ),
      'resourceName?': type('string').describe(
        'Required. The relative metadata resource name in the following format.databases/{database_id} or databases/{database_id}/tables/{table_id} or databases/{database_id}/tables/{table_id}/partitions/{partition_id}',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaServiceExportMetadata = os
  .route({
    method: 'POST',
    path: '/v1beta/{service}:exportMetadata',
    tags: ['projects'],
    description: 'Exports metadata from a service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      service: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'databaseDumpType?': type("'TYPE_UNSPECIFIED' | 'MYSQL' | 'AVRO'").describe(
        'Optional. The type of the database dump. If unspecified, defaults to MYSQL.',
      ),
      'destinationGcsFolder?': type('string').describe(
        'A Cloud Storage URI of a folder, in the format gs:///. A sub-folder containing exported files will be created below it.',
      ),
      'requestId?': type('string').describe(
        'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaServiceMoveTableToDatabase = os
  .route({
    method: 'POST',
    path: '/v1beta/{service}:moveTableToDatabase',
    tags: ['projects'],
    description: 'Move a table to another database.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      service: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'dbName?': type('string').describe(
        'Required. The name of the database where the table resides.',
      ),
      'destinationDbName?': type('string').describe(
        'Required. The name of the database where the table should be moved.',
      ),
      'tableName?': type('string').describe('Required. The name of the table to be moved.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaServiceQueryMetadata = os
  .route({
    method: 'POST',
    path: '/v1beta/{service}:queryMetadata',
    tags: ['projects'],
    description: 'Query DPMS metadata.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      service: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'query?': type('string').describe(
        'Required. A read-only SQL query to execute against the metadata database. The query cannot change or mutate the data.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaServiceRestore = os
  .route({
    method: 'POST',
    path: '/v1beta/{service}:restore',
    tags: ['projects'],
    description: 'Restores a service from a backup.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      service: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'backup?': type('string').describe(
        'Required. The relative resource name of the metastore service backup to restore from, in the following form:projects/{project_id}/locations/{location_id}/services/{service_id}/backups/{backup_id}.',
      ),
      'requestId?': type('string').describe(
        'Optional. A request ID. Specify a unique request ID to allow the server to ignore the request if it has completed. The server will ignore subsequent requests that provide a duplicate request ID for at least 60 minutes after the first request.For example, if an initial request times out, followed by another request with the same request ID, the server ignores the second request to prevent the creation of duplicate commitments.The request ID must be a valid UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier#Format). A zero UUID (00000000-0000-0000-0000-000000000000) is not supported.',
      ),
      'restoreType?': type("'RESTORE_TYPE_UNSPECIFIED' | 'FULL' | 'METADATA_ONLY'").describe(
        'Optional. The type of restore. If unspecified, defaults to METADATA_ONLY.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
