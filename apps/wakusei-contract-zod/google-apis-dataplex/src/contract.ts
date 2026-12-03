import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  EmptySchema,
  GoogleCloudDataplexV1AssetDiscoverySpecSchema,
  GoogleCloudDataplexV1AssetDiscoveryStatusSchema,
  GoogleCloudDataplexV1AssetResourceSpecSchema,
  GoogleCloudDataplexV1AssetResourceStatusSchema,
  GoogleCloudDataplexV1AssetSecurityStatusSchema,
  GoogleCloudDataplexV1AssetStatusSchema,
  GoogleCloudDataplexV1ContentNotebookSchema,
  GoogleCloudDataplexV1ContentSchema,
  GoogleCloudDataplexV1ContentSqlScriptSchema,
  GoogleCloudDataplexV1DataAccessSpecSchema,
  GoogleCloudDataplexV1DataAttributeBindingPathSchema,
  GoogleCloudDataplexV1DataProfileResultSchema,
  GoogleCloudDataplexV1DataProfileSpecSchema,
  GoogleCloudDataplexV1DataQualityResultSchema,
  GoogleCloudDataplexV1DataQualitySpecSchema,
  GoogleCloudDataplexV1DataScanExecutionSpecSchema,
  GoogleCloudDataplexV1DataScanExecutionStatusSchema,
  GoogleCloudDataplexV1DataSourceSchema,
  GoogleCloudDataplexV1EntityCompatibilityStatusSchema,
  GoogleCloudDataplexV1EntitySchema,
  GoogleCloudDataplexV1EnvironmentEndpointsSchema,
  GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema,
  GoogleCloudDataplexV1EnvironmentSessionSpecSchema,
  GoogleCloudDataplexV1EnvironmentSessionStatusSchema,
  GoogleCloudDataplexV1LakeMetastoreSchema,
  GoogleCloudDataplexV1LakeMetastoreStatusSchema,
  GoogleCloudDataplexV1ListActionsResponseSchema,
  GoogleCloudDataplexV1ListAssetsResponseSchema,
  GoogleCloudDataplexV1ListContentResponseSchema,
  GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema,
  GoogleCloudDataplexV1ListDataAttributesResponseSchema,
  GoogleCloudDataplexV1ListDataScansResponseSchema,
  GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema,
  GoogleCloudDataplexV1ListEntitiesResponseSchema,
  GoogleCloudDataplexV1ListEnvironmentsResponseSchema,
  GoogleCloudDataplexV1ListJobsResponseSchema,
  GoogleCloudDataplexV1ListLakesResponseSchema,
  GoogleCloudDataplexV1ListPartitionsResponseSchema,
  GoogleCloudDataplexV1ListSessionsResponseSchema,
  GoogleCloudDataplexV1ListTasksResponseSchema,
  GoogleCloudDataplexV1ListZonesResponseSchema,
  GoogleCloudDataplexV1PartitionSchema,
  GoogleCloudDataplexV1ResourceAccessSpecSchema,
  GoogleCloudDataplexV1RunTaskResponseSchema,
  GoogleCloudDataplexV1SchemaSchema,
  GoogleCloudDataplexV1StorageAccessSchema,
  GoogleCloudDataplexV1StorageFormatSchema,
  GoogleCloudDataplexV1TaskExecutionSpecSchema,
  GoogleCloudDataplexV1TaskExecutionStatusSchema,
  GoogleCloudDataplexV1TaskNotebookTaskConfigSchema,
  GoogleCloudDataplexV1TaskSparkTaskConfigSchema,
  GoogleCloudDataplexV1TaskTriggerSpecSchema,
  GoogleCloudDataplexV1ZoneDiscoverySpecSchema,
  GoogleCloudDataplexV1ZoneResourceSpecSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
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
        view: z.enum(['ENTITY_VIEW_UNSPECIFIED', 'BASIC', 'SCHEMA', 'FULL']).exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  putV1Name: oc
    .route({
      method: 'PUT',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Update a metadata entity. Only supports full resource update.',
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
        validateOnly: z.stringbool().exactOptional(),
        access: GoogleCloudDataplexV1StorageAccessSchema.exactOptional(),
        asset: z
          .string()
          .meta({
            description:
              'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
          })
          .exactOptional(),
        catalogEntry: z
          .string()
          .meta({
            description: 'Output only. The name of the associated Data Catalog entry.',
            readOnly: true,
          })
          .exactOptional(),
        compatibility: GoogleCloudDataplexV1EntityCompatibilityStatusSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the entity was created.',
            readOnly: true,
          })
          .exactOptional(),
        dataPath: z
          .string()
          .meta({
            description:
              'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
          })
          .exactOptional(),
        dataPathPattern: z
          .string()
          .meta({
            description:
              'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description: 'Optional. Display name must be shorter than or equal to 256 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
          })
          .exactOptional(),
        format: GoogleCloudDataplexV1StorageFormatSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
          })
          .exactOptional(),
        schema: GoogleCloudDataplexV1SchemaSchema.exactOptional(),
        system: z
          .enum(['STORAGE_SYSTEM_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY'])
          .meta({
            description: 'Required. Immutable. Identifies the storage system of the entity data.',
          })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'TABLE', 'FILESET'])
          .meta({ description: 'Required. Immutable. The type of entity.' })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the entity was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1EntitySchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns google.rpc.Code.UNIMPLEMENTED.",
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
      }),
    )
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Updates an asset resource.',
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
        validateOnly: z.stringbool().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the asset was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the asset.' })
          .exactOptional(),
        discoverySpec: GoogleCloudDataplexV1AssetDiscoverySpecSchema.exactOptional(),
        discoveryStatus: GoogleCloudDataplexV1AssetDiscoveryStatusSchema.exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User defined labels for the asset.' })
          .exactOptional(),
        resourceSpec: GoogleCloudDataplexV1AssetResourceSpecSchema.exactOptional(),
        resourceStatus: GoogleCloudDataplexV1AssetResourceStatusSchema.exactOptional(),
        securityStatus: GoogleCloudDataplexV1AssetSecurityStatusSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
          .meta({ description: 'Output only. Current state of the asset.', readOnly: true })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the asset was last updated.',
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
    .output(GoogleCloudLocationListLocationsResponseSchema),
  getV1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/operations',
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
    .output(GoogleLongrunningListOperationsResponseSchema),
  postV1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:cancel',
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
  postV1NameRun: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:run',
      tags: ['projects'],
      description: 'Run an on demand execution of a Task.',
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
    .output(GoogleCloudDataplexV1RunTaskResponseSchema),
  getV1ParentActions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/actions',
      tags: ['projects'],
      description: 'Lists action resources in an asset.',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListActionsResponseSchema),
  getV1ParentAssets: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/assets',
      tags: ['projects'],
      description: 'Lists asset resources in a zone.',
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
    .output(GoogleCloudDataplexV1ListAssetsResponseSchema),
  postV1ParentAssets: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/assets',
      tags: ['projects'],
      description: 'Creates an asset resource.',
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
        assetId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the asset was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the asset.' })
          .exactOptional(),
        discoverySpec: GoogleCloudDataplexV1AssetDiscoverySpecSchema.exactOptional(),
        discoveryStatus: GoogleCloudDataplexV1AssetDiscoveryStatusSchema.exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User defined labels for the asset.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
            readOnly: true,
          })
          .exactOptional(),
        resourceSpec: GoogleCloudDataplexV1AssetResourceSpecSchema.exactOptional(),
        resourceStatus: GoogleCloudDataplexV1AssetResourceStatusSchema.exactOptional(),
        securityStatus: GoogleCloudDataplexV1AssetSecurityStatusSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
          .meta({ description: 'Output only. Current state of the asset.', readOnly: true })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the asset was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentAttributes: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/attributes',
      tags: ['projects'],
      description: 'Lists Data Attribute resources in a DataTaxonomy.',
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
    .output(GoogleCloudDataplexV1ListDataAttributesResponseSchema),
  postV1ParentAttributes: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/attributes',
      tags: ['projects'],
      description: 'Create a DataAttribute resource.',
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
        dataAttributeId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        attributeCount: z
          .int32()
          .meta({
            description: 'Output only. The number of child attributes present for this attribute.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the DataAttribute was created.',
            readOnly: true,
          })
          .exactOptional(),
        dataAccessSpec: GoogleCloudDataplexV1DataAccessSpecSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the DataAttribute.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User-defined labels for the DataAttribute.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the dataAttribute, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}.',
            readOnly: true,
          })
          .exactOptional(),
        parentId: z
          .string()
          .meta({
            description:
              'Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -> b -> c -> d -> e, depth = 4',
          })
          .exactOptional(),
        resourceAccessSpec: GoogleCloudDataplexV1ResourceAccessSpecSchema.exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the DataAttribute was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentContent: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/content',
      tags: ['projects'],
      description: 'List content.',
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
    .output(GoogleCloudDataplexV1ListContentResponseSchema),
  postV1ParentContent: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/content',
      tags: ['projects'],
      description: 'Create a content.',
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
        validateOnly: z.stringbool().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Content creation time.', readOnly: true })
          .exactOptional(),
        dataText: z
          .string()
          .meta({ description: 'Required. Content data in string format.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the content.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User defined labels for the content.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
            readOnly: true,
          })
          .exactOptional(),
        notebook: GoogleCloudDataplexV1ContentNotebookSchema.exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
          })
          .exactOptional(),
        sqlScript: GoogleCloudDataplexV1ContentSqlScriptSchema.exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the content was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ContentSchema),
  getV1ParentContentitems: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/contentitems',
      tags: ['projects'],
      description: 'List content.',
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
    .output(GoogleCloudDataplexV1ListContentResponseSchema),
  postV1ParentContentitems: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/contentitems',
      tags: ['projects'],
      description: 'Create a content.',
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
        validateOnly: z.stringbool().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Content creation time.', readOnly: true })
          .exactOptional(),
        dataText: z
          .string()
          .meta({ description: 'Required. Content data in string format.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the content.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User defined labels for the content.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
            readOnly: true,
          })
          .exactOptional(),
        notebook: GoogleCloudDataplexV1ContentNotebookSchema.exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
          })
          .exactOptional(),
        sqlScript: GoogleCloudDataplexV1ContentSqlScriptSchema.exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the content was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ContentSchema),
  getV1ParentDataAttributeBindings: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/dataAttributeBindings',
      tags: ['projects'],
      description: 'Lists DataAttributeBinding resources in a project and location.',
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
    .output(GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema),
  postV1ParentDataAttributeBindings: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/dataAttributeBindings',
      tags: ['projects'],
      description: 'Create a DataAttributeBinding resource.',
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
        dataAttributeBindingId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the DataAttributeBinding was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the DataAttributeBinding.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User-defined labels for the DataAttributeBinding.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the Data Attribute Binding, of the form: projects/{project_number}/locations/{location}/dataAttributeBindings/{data_attribute_binding_id}',
            readOnly: true,
          })
          .exactOptional(),
        paths: z
          .array(GoogleCloudDataplexV1DataAttributeBindingPathSchema)
          .meta({
            description:
              'Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.',
          })
          .exactOptional(),
        resource: z
          .string()
          .meta({
            description:
              'Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/entities/{entity_id} Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.',
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the DataAttributeBinding was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentDataScans: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/dataScans',
      tags: ['projects'],
      description: 'Lists DataScans.',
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
    .output(GoogleCloudDataplexV1ListDataScansResponseSchema),
  postV1ParentDataScans: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/dataScans',
      tags: ['projects'],
      description: 'Creates a DataScan resource.',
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
        dataScanId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time when the scan was created.', readOnly: true })
          .exactOptional(),
        data: GoogleCloudDataplexV1DataSourceSchema.exactOptional(),
        dataProfileResult: GoogleCloudDataplexV1DataProfileResultSchema.exactOptional(),
        dataProfileSpec: GoogleCloudDataplexV1DataProfileSpecSchema.exactOptional(),
        dataQualityResult: GoogleCloudDataplexV1DataQualityResultSchema.exactOptional(),
        dataQualitySpec: GoogleCloudDataplexV1DataQualitySpecSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Optional. Description of the scan. Must be between 1-1024 characters.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description: 'Optional. User friendly display name. Must be between 1-256 characters.',
          })
          .exactOptional(),
        executionSpec: GoogleCloudDataplexV1DataScanExecutionSpecSchema.exactOptional(),
        executionStatus: GoogleCloudDataplexV1DataScanExecutionStatusSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User-defined labels for the scan.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the scan, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
          .meta({ description: 'Output only. Current state of the DataScan.', readOnly: true })
          .exactOptional(),
        type: z
          .enum(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE'])
          .meta({ description: 'Output only. The type of DataScan.', readOnly: true })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the scan was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentDataTaxonomies: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/dataTaxonomies',
      tags: ['projects'],
      description: 'Lists DataTaxonomy resources in a project and location.',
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
    .output(GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema),
  postV1ParentDataTaxonomies: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/dataTaxonomies',
      tags: ['projects'],
      description: 'Create a DataTaxonomy resource.',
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
        dataTaxonomyId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        attributeCount: z
          .int32()
          .meta({
            description: 'Output only. The number of attributes in the DataTaxonomy.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the DataTaxonomy was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the DataTaxonomy.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User-defined labels for the DataTaxonomy.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the DataTaxonomy, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{data_taxonomy_id}.',
            readOnly: true,
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the dataTaxonomy. This ID will be different if the DataTaxonomy is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the DataTaxonomy was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentEntities: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/entities',
      tags: ['projects'],
      description: 'List metadata entities in a zone.',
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['ENTITY_VIEW_UNSPECIFIED', 'TABLES', 'FILESETS']).exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListEntitiesResponseSchema),
  postV1ParentEntities: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/entities',
      tags: ['projects'],
      description: 'Create a metadata entity.',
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
        validateOnly: z.stringbool().exactOptional(),
        access: GoogleCloudDataplexV1StorageAccessSchema.exactOptional(),
        asset: z
          .string()
          .meta({
            description:
              'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
          })
          .exactOptional(),
        catalogEntry: z
          .string()
          .meta({
            description: 'Output only. The name of the associated Data Catalog entry.',
            readOnly: true,
          })
          .exactOptional(),
        compatibility: GoogleCloudDataplexV1EntityCompatibilityStatusSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the entity was created.',
            readOnly: true,
          })
          .exactOptional(),
        dataPath: z
          .string()
          .meta({
            description:
              'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
          })
          .exactOptional(),
        dataPathPattern: z
          .string()
          .meta({
            description:
              'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description: 'Optional. Display name must be shorter than or equal to 256 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
          })
          .exactOptional(),
        format: GoogleCloudDataplexV1StorageFormatSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the entity, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{id}.',
            readOnly: true,
          })
          .exactOptional(),
        schema: GoogleCloudDataplexV1SchemaSchema.exactOptional(),
        system: z
          .enum(['STORAGE_SYSTEM_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY'])
          .meta({
            description: 'Required. Immutable. Identifies the storage system of the entity data.',
          })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'TABLE', 'FILESET'])
          .meta({ description: 'Required. Immutable. The type of entity.' })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the entity was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1EntitySchema),
  getV1ParentEnvironments: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/environments',
      tags: ['projects'],
      description: 'Lists environments under the given lake.',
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
    .output(GoogleCloudDataplexV1ListEnvironmentsResponseSchema),
  postV1ParentEnvironments: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/environments',
      tags: ['projects'],
      description: 'Create an environment resource.',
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
        environmentId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Environment creation time.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the environment.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        endpoints: GoogleCloudDataplexV1EnvironmentEndpointsSchema.exactOptional(),
        infrastructureSpec:
          GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User defined labels for the environment.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the environment, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}',
            readOnly: true,
          })
          .exactOptional(),
        sessionSpec: GoogleCloudDataplexV1EnvironmentSessionSpecSchema.exactOptional(),
        sessionStatus: GoogleCloudDataplexV1EnvironmentSessionStatusSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
          .meta({ description: 'Output only. Current state of the environment.', readOnly: true })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the environment. This ID will be different if the environment is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the environment was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentJobs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/jobs',
      tags: ['projects'],
      description: 'Lists Jobs under the given task.',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListJobsResponseSchema),
  getV1ParentLakes: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/lakes',
      tags: ['projects'],
      description: 'Lists lake resources in a project and location.',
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
    .output(GoogleCloudDataplexV1ListLakesResponseSchema),
  postV1ParentLakes: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/lakes',
      tags: ['projects'],
      description: 'Creates a lake resource.',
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
        lakeId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        assetStatus: GoogleCloudDataplexV1AssetStatusSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time when the lake was created.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the lake.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User-defined labels for the lake.' })
          .exactOptional(),
        metastore: GoogleCloudDataplexV1LakeMetastoreSchema.exactOptional(),
        metastoreStatus: GoogleCloudDataplexV1LakeMetastoreStatusSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
            readOnly: true,
          })
          .exactOptional(),
        serviceAccount: z
          .string()
          .meta({
            description:
              'Output only. Service account associated with this lake. This service account must be authorized to access or operate on resources managed by the lake.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
          .meta({ description: 'Output only. Current state of the lake.', readOnly: true })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the lake. This ID will be different if the lake is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the lake was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentPartitions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/partitions',
      tags: ['projects'],
      description: 'List metadata partitions of an entity.',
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
    .output(GoogleCloudDataplexV1ListPartitionsResponseSchema),
  postV1ParentPartitions: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/partitions',
      tags: ['projects'],
      description: 'Create a metadata partition.',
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
        validateOnly: z.stringbool().exactOptional(),
        etag: z
          .string()
          .meta({ description: 'Optional. The etag for this partition.' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.',
            readOnly: true,
          })
          .exactOptional(),
        values: z
          .array(z.string())
          .meta({
            description:
              'Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1PartitionSchema),
  getV1ParentSessions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/sessions',
      tags: ['projects'],
      description: 'Lists session resources in an environment.',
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
    .output(GoogleCloudDataplexV1ListSessionsResponseSchema),
  getV1ParentTasks: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/tasks',
      tags: ['projects'],
      description: 'Lists tasks under the given lake.',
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
    .output(GoogleCloudDataplexV1ListTasksResponseSchema),
  postV1ParentTasks: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/tasks',
      tags: ['projects'],
      description: 'Creates a task resource within a lake.',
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
        taskId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time when the task was created.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the task.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        executionSpec: GoogleCloudDataplexV1TaskExecutionSpecSchema.exactOptional(),
        executionStatus: GoogleCloudDataplexV1TaskExecutionStatusSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User-defined labels for the task.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the task, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/ tasks/{task_id}.',
            readOnly: true,
          })
          .exactOptional(),
        notebook: GoogleCloudDataplexV1TaskNotebookTaskConfigSchema.exactOptional(),
        spark: GoogleCloudDataplexV1TaskSparkTaskConfigSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
          .meta({ description: 'Output only. Current state of the task.', readOnly: true })
          .exactOptional(),
        triggerSpec: GoogleCloudDataplexV1TaskTriggerSpecSchema.exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the task was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentZones: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/zones',
      tags: ['projects'],
      description: 'Lists zone resources in a lake.',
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
    .output(GoogleCloudDataplexV1ListZonesResponseSchema),
  postV1ParentZones: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/zones',
      tags: ['projects'],
      description: 'Creates a zone resource within a lake.',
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
        validateOnly: z.stringbool().exactOptional(),
        zoneId: z.string().exactOptional(),
        assetStatus: GoogleCloudDataplexV1AssetStatusSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time when the zone was created.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the zone.' })
          .exactOptional(),
        discoverySpec: GoogleCloudDataplexV1ZoneDiscoverySpecSchema.exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User defined labels for the zone.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
            readOnly: true,
          })
          .exactOptional(),
        resourceSpec: GoogleCloudDataplexV1ZoneResourceSpecSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
          .meta({ description: 'Output only. Current state of the zone.', readOnly: true })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'RAW', 'CURATED'])
          .meta({ description: 'Required. Immutable. The type of the zone.' })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the zone was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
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
    .output(GoogleIamV1PolicySchema),
  postV1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:setIamPolicy',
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
        policy: GoogleIamV1PolicySchema.exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:testIamPermissions',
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
    .output(GoogleIamV1TestIamPermissionsResponseSchema),
}
