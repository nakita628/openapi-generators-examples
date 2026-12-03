import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        view: z.enum(['ENTITY_VIEW_UNSPECIFIED', 'BASIC', 'SCHEMA', 'FULL']).exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        validateOnly: z.boolean().exactOptional(),
        access: GoogleCloudDataplexV1StorageAccessSchema.meta({
          description:
            'Output only. Identifies the access mechanism to the entity. Not user settable.',
          readOnly: true,
        }).exactOptional(),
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
        compatibility: GoogleCloudDataplexV1EntityCompatibilityStatusSchema.meta({
          description: 'Output only. Metadata stores that the entity is compatible with.',
          readOnly: true,
        }).exactOptional(),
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
        format: GoogleCloudDataplexV1StorageFormatSchema.meta({
          description:
            'Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
          })
          .exactOptional(),
        schema: GoogleCloudDataplexV1SchemaSchema.meta({
          description:
            'Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response.',
        }).exactOptional(),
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
    .output(GoogleCloudDataplexV1EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        etag: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
        discoverySpec: GoogleCloudDataplexV1AssetDiscoverySpecSchema.meta({
          description:
            'Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone.',
        }).exactOptional(),
        discoveryStatus: GoogleCloudDataplexV1AssetDiscoveryStatusSchema.meta({
          description:
            'Output only. Status of the discovery feature applied to data referenced by this asset.',
          readOnly: true,
        }).exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. User friendly display name.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. User defined labels for the asset.' })
          .exactOptional(),
        resourceSpec: GoogleCloudDataplexV1AssetResourceSpecSchema.meta({
          description: 'Required. Specification of the resource that is referenced by this asset.',
        }).exactOptional(),
        resourceStatus: GoogleCloudDataplexV1AssetResourceStatusSchema.meta({
          description: 'Output only. Status of the resource referenced by this asset.',
          readOnly: true,
        }).exactOptional(),
        securityStatus: GoogleCloudDataplexV1AssetSecurityStatusSchema.meta({
          description:
            'Output only. Status of the security policy applied to resource referenced by this asset.',
          readOnly: true,
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudLocationListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRun: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudDataplexV1RunTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentActions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAssets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAssets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        assetId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
        discoverySpec: GoogleCloudDataplexV1AssetDiscoverySpecSchema.meta({
          description:
            'Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone.',
        }).exactOptional(),
        discoveryStatus: GoogleCloudDataplexV1AssetDiscoveryStatusSchema.meta({
          description:
            'Output only. Status of the discovery feature applied to data referenced by this asset.',
          readOnly: true,
        }).exactOptional(),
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
        resourceSpec: GoogleCloudDataplexV1AssetResourceSpecSchema.meta({
          description: 'Required. Specification of the resource that is referenced by this asset.',
        }).exactOptional(),
        resourceStatus: GoogleCloudDataplexV1AssetResourceStatusSchema.meta({
          description: 'Output only. Status of the resource referenced by this asset.',
          readOnly: true,
        }).exactOptional(),
        securityStatus: GoogleCloudDataplexV1AssetSecurityStatusSchema.meta({
          description:
            'Output only. Status of the security policy applied to resource referenced by this asset.',
          readOnly: true,
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAttributes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListDataAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAttributes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        dataAttributeId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
        dataAccessSpec: GoogleCloudDataplexV1DataAccessSpecSchema.meta({
          description:
            'Optional. Specified when applied to data stored on the resource (eg: rows, columns in BigQuery Tables).',
        }).exactOptional(),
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
        resourceAccessSpec: GoogleCloudDataplexV1ResourceAccessSpecSchema.meta({
          description:
            'Optional. Specified when applied to a resource (eg: Cloud Storage bucket, BigQuery dataset, BigQuery table).',
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContent: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentContent: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        validateOnly: z.boolean().exactOptional(),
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
        notebook: GoogleCloudDataplexV1ContentNotebookSchema.meta({
          description: 'Notebook related configurations.',
        }).exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
          })
          .exactOptional(),
        sqlScript: GoogleCloudDataplexV1ContentSqlScriptSchema.meta({
          description: 'Sql Script related configurations.',
        }).exactOptional(),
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
    .output(GoogleCloudDataplexV1ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContentitems: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentContentitems: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        validateOnly: z.boolean().exactOptional(),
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
        notebook: GoogleCloudDataplexV1ContentNotebookSchema.meta({
          description: 'Notebook related configurations.',
        }).exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
          })
          .exactOptional(),
        sqlScript: GoogleCloudDataplexV1ContentSqlScriptSchema.meta({
          description: 'Sql Script related configurations.',
        }).exactOptional(),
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
    .output(GoogleCloudDataplexV1ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataAttributeBindings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataAttributeBindings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        dataAttributeBindingId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataScans: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListDataScansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataScans: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        dataScanId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time when the scan was created.', readOnly: true })
          .exactOptional(),
        data: GoogleCloudDataplexV1DataSourceSchema.meta({
          description: 'Required. The data source for DataScan.',
        }).exactOptional(),
        dataProfileResult: GoogleCloudDataplexV1DataProfileResultSchema.meta({
          description: 'Output only. The result of the data profile scan.',
          readOnly: true,
        }).exactOptional(),
        dataProfileSpec: GoogleCloudDataplexV1DataProfileSpecSchema.meta({
          description: 'DataProfileScan related setting.',
        }).exactOptional(),
        dataQualityResult: GoogleCloudDataplexV1DataQualityResultSchema.meta({
          description: 'Output only. The result of the data quality scan.',
          readOnly: true,
        }).exactOptional(),
        dataQualitySpec: GoogleCloudDataplexV1DataQualitySpecSchema.meta({
          description: 'DataQualityScan related setting.',
        }).exactOptional(),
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
        executionSpec: GoogleCloudDataplexV1DataScanExecutionSpecSchema.meta({
          description:
            'Optional. DataScan execution settings.If not specified, the fields in it will use their default values.',
        }).exactOptional(),
        executionStatus: GoogleCloudDataplexV1DataScanExecutionStatusSchema.meta({
          description: 'Output only. Status of the data scan execution.',
          readOnly: true,
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataTaxonomies: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataTaxonomies: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        dataTaxonomyId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEntities: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['ENTITY_VIEW_UNSPECIFIED', 'TABLES', 'FILESETS']).exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListEntitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEntities: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        validateOnly: z.boolean().exactOptional(),
        access: GoogleCloudDataplexV1StorageAccessSchema.meta({
          description:
            'Output only. Identifies the access mechanism to the entity. Not user settable.',
          readOnly: true,
        }).exactOptional(),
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
        compatibility: GoogleCloudDataplexV1EntityCompatibilityStatusSchema.meta({
          description: 'Output only. Metadata stores that the entity is compatible with.',
          readOnly: true,
        }).exactOptional(),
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
        format: GoogleCloudDataplexV1StorageFormatSchema.meta({
          description:
            'Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery.',
        }).exactOptional(),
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
        schema: GoogleCloudDataplexV1SchemaSchema.meta({
          description:
            'Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response.',
        }).exactOptional(),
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
    .output(GoogleCloudDataplexV1EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEnvironments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListEnvironmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEnvironments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        environmentId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
        endpoints: GoogleCloudDataplexV1EnvironmentEndpointsSchema.meta({
          description:
            'Output only. URI Endpoints to access sessions associated with the Environment.',
          readOnly: true,
        }).exactOptional(),
        infrastructureSpec: GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema.meta({
          description: 'Required. Infrastructure specification for the Environment.',
        }).exactOptional(),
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
        sessionSpec: GoogleCloudDataplexV1EnvironmentSessionSpecSchema.meta({
          description: 'Optional. Configuration for sessions created for this environment.',
        }).exactOptional(),
        sessionStatus: GoogleCloudDataplexV1EnvironmentSessionStatusSchema.meta({
          description: 'Output only. Status of sessions created for this environment.',
          readOnly: true,
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentJobs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentLakes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListLakesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentLakes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        lakeId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        assetStatus: GoogleCloudDataplexV1AssetStatusSchema.meta({
          description: 'Output only. Aggregated status of the underlying assets of the lake.',
          readOnly: true,
        }).exactOptional(),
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
        metastore: GoogleCloudDataplexV1LakeMetastoreSchema.meta({
          description:
            'Optional. Settings to manage lake and Dataproc Metastore service instance association.',
        }).exactOptional(),
        metastoreStatus: GoogleCloudDataplexV1LakeMetastoreStatusSchema.meta({
          description: 'Output only. Metastore status of the lake.',
          readOnly: true,
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPartitions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListPartitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPartitions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        validateOnly: z.boolean().exactOptional(),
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
    .output(GoogleCloudDataplexV1PartitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSessions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTasks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTasks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        taskId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
        executionSpec: GoogleCloudDataplexV1TaskExecutionSpecSchema.meta({
          description: 'Required. Spec related to how a task is executed.',
        }).exactOptional(),
        executionStatus: GoogleCloudDataplexV1TaskExecutionStatusSchema.meta({
          description: 'Output only. Status of the latest task executions.',
          readOnly: true,
        }).exactOptional(),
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
        notebook: GoogleCloudDataplexV1TaskNotebookTaskConfigSchema.meta({
          description: 'Config related to running scheduled Notebooks.',
        }).exactOptional(),
        spark: GoogleCloudDataplexV1TaskSparkTaskConfigSchema.meta({
          description: 'Config related to running custom Spark tasks.',
        }).exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED'])
          .meta({ description: 'Output only. Current state of the task.', readOnly: true })
          .exactOptional(),
        triggerSpec: GoogleCloudDataplexV1TaskTriggerSpecSchema.meta({
          description: 'Required. Spec related to how often and when a task should be triggered.',
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentZones: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudDataplexV1ListZonesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentZones: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        validateOnly: z.boolean().exactOptional(),
        zoneId: z.string().exactOptional(),
        assetStatus: GoogleCloudDataplexV1AssetStatusSchema.meta({
          description: 'Output only. Aggregated status of the underlying assets of the zone.',
          readOnly: true,
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time when the zone was created.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the zone.' })
          .exactOptional(),
        discoverySpec: GoogleCloudDataplexV1ZoneDiscoverySpecSchema.meta({
          description:
            'Optional. Specification of the discovery feature applied to data in this zone.',
        }).exactOptional(),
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
        resourceSpec: GoogleCloudDataplexV1ZoneResourceSpecSchema.meta({
          description:
            'Required. Specification of the resources that are referenced by the assets within this zone.',
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        'options.requestedPolicyVersion': z.int().exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        policy: GoogleIamV1PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
