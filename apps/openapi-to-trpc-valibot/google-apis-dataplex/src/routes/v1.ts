import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        view: v.optional(v.picklist(['ENTITY_VIEW_UNSPECIFIED', 'BASIC', 'SCHEMA', 'FULL'])),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Name: t.procedure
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
        validateOnly: v.optional(v.boolean()),
        access: v.optional(
          v.pipe(
            GoogleCloudDataplexV1StorageAccessSchema,
            v.description(
              'Output only. Identifies the access mechanism to the entity. Not user settable.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        asset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
            ),
          ),
        ),
        catalogEntry: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the associated Data Catalog entry.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        compatibility: v.optional(
          v.pipe(
            GoogleCloudDataplexV1EntityCompatibilityStatusSchema,
            v.description('Output only. Metadata stores that the entity is compatible with.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the entity was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
            ),
          ),
        ),
        dataPathPattern: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Display name must be shorter than or equal to 256 characters.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
            ),
          ),
        ),
        format: v.optional(
          v.pipe(
            GoogleCloudDataplexV1StorageFormatSchema,
            v.description(
              'Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
            ),
          ),
        ),
        schema: v.optional(
          v.pipe(
            GoogleCloudDataplexV1SchemaSchema,
            v.description(
              'Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response.',
            ),
          ),
        ),
        system: v.optional(
          v.pipe(
            v.picklist(['STORAGE_SYSTEM_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY']),
            v.description('Required. Immutable. Identifies the storage system of the entity data.'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'TABLE', 'FILESET']),
            v.description('Required. Immutable. The type of entity.'),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the entity was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudDataplexV1EntitySchema)
    .mutation(() => {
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
        etag: v.optional(v.string()),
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
        validateOnly: v.optional(v.boolean()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the asset was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the asset.')),
        ),
        discoverySpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetDiscoverySpecSchema,
            v.description(
              'Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone.',
            ),
          ),
        ),
        discoveryStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetDiscoveryStatusSchema,
            v.description(
              'Output only. Status of the discovery feature applied to data referenced by this asset.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. User friendly display name.')),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User defined labels for the asset.'),
          ),
        ),
        resourceSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetResourceSpecSchema,
            v.description(
              'Required. Specification of the resource that is referenced by this asset.',
            ),
          ),
        ),
        resourceStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetResourceStatusSchema,
            v.description('Output only. Status of the resource referenced by this asset.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        securityStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetSecurityStatusSchema,
            v.description(
              'Output only. Status of the security policy applied to resource referenced by this asset.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
            v.description('Output only. Current state of the asset.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the asset was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudLocationListLocationsResponseSchema)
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
    .output(GoogleLongrunningListOperationsResponseSchema)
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
  postV1NameRun: t.procedure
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
    .output(GoogleCloudDataplexV1RunTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentActions: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDataplexV1ListActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAssets: t.procedure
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
    .output(GoogleCloudDataplexV1ListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAssets: t.procedure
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
        assetId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the asset was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the asset.')),
        ),
        discoverySpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetDiscoverySpecSchema,
            v.description(
              'Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone.',
            ),
          ),
        ),
        discoveryStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetDiscoveryStatusSchema,
            v.description(
              'Output only. Status of the discovery feature applied to data referenced by this asset.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. User friendly display name.')),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User defined labels for the asset.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the asset, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/assets/{asset_id}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        resourceSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetResourceSpecSchema,
            v.description(
              'Required. Specification of the resource that is referenced by this asset.',
            ),
          ),
        ),
        resourceStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetResourceStatusSchema,
            v.description('Output only. Status of the resource referenced by this asset.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        securityStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetSecurityStatusSchema,
            v.description(
              'Output only. Status of the security policy applied to resource referenced by this asset.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
            v.description('Output only. Current state of the asset.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the asset was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAttributes: t.procedure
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
    .output(GoogleCloudDataplexV1ListDataAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAttributes: t.procedure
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
        dataAttributeId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        attributeCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of child attributes present for this attribute.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the DataAttribute was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataAccessSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1DataAccessSpecSchema,
            v.description(
              'Optional. Specified when applied to data stored on the resource (eg: rows, columns in BigQuery Tables).',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the DataAttribute.')),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. User friendly display name.')),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User-defined labels for the DataAttribute.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the dataAttribute, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -> b -> c -> d -> e, depth = 4',
            ),
          ),
        ),
        resourceAccessSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1ResourceAccessSpecSchema,
            v.description(
              'Optional. Specified when applied to a resource (eg: Cloud Storage bucket, BigQuery dataset, BigQuery table).',
            ),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the DataAttribute was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContent: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDataplexV1ListContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentContent: t.procedure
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
        validateOnly: v.optional(v.boolean()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Content creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataText: v.optional(
          v.pipe(v.string(), v.description('Required. Content data in string format.')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the content.')),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User defined labels for the content.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        notebook: v.optional(
          v.pipe(
            GoogleCloudDataplexV1ContentNotebookSchema,
            v.description('Notebook related configurations.'),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
            ),
          ),
        ),
        sqlScript: v.optional(
          v.pipe(
            GoogleCloudDataplexV1ContentSqlScriptSchema,
            v.description('Sql Script related configurations.'),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the content was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudDataplexV1ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentContentitems: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDataplexV1ListContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentContentitems: t.procedure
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
        validateOnly: v.optional(v.boolean()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Content creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataText: v.optional(
          v.pipe(v.string(), v.description('Required. Content data in string format.')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the content.')),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User defined labels for the content.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the content, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/content/{content_id}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        notebook: v.optional(
          v.pipe(
            GoogleCloudDataplexV1ContentNotebookSchema,
            v.description('Notebook related configurations.'),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The path for the Content file, represented as directory structure. Unique within a lake. Limited to alphanumerics, hyphens, underscores, dots and slashes.',
            ),
          ),
        ),
        sqlScript: v.optional(
          v.pipe(
            GoogleCloudDataplexV1ContentSqlScriptSchema,
            v.description('Sql Script related configurations.'),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the content. This ID will be different if the content is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the content was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudDataplexV1ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataAttributeBindings: t.procedure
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
    .output(GoogleCloudDataplexV1ListDataAttributeBindingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataAttributeBindings: t.procedure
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
        dataAttributeBindingId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        attributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the DataAttributeBinding was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the DataAttributeBinding.')),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. User friendly display name.')),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User-defined labels for the DataAttributeBinding.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the Data Attribute Binding, of the form: projects/{project_number}/locations/{location}/dataAttributeBindings/{data_attribute_binding_id}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        paths: v.optional(
          v.pipe(
            v.array(GoogleCloudDataplexV1DataAttributeBindingPathSchema),
            v.description(
              'Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.',
            ),
          ),
        ),
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/entities/{entity_id} Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.',
            ),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the DataAttributeBinding was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataScans: t.procedure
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
    .output(GoogleCloudDataplexV1ListDataScansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataScans: t.procedure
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
        dataScanId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the scan was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        data: v.optional(
          v.pipe(
            GoogleCloudDataplexV1DataSourceSchema,
            v.description('Required. The data source for DataScan.'),
          ),
        ),
        dataProfileResult: v.optional(
          v.pipe(
            GoogleCloudDataplexV1DataProfileResultSchema,
            v.description('Output only. The result of the data profile scan.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataProfileSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1DataProfileSpecSchema,
            v.description('DataProfileScan related setting.'),
          ),
        ),
        dataQualityResult: v.optional(
          v.pipe(
            GoogleCloudDataplexV1DataQualityResultSchema,
            v.description('Output only. The result of the data quality scan.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataQualitySpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1DataQualitySpecSchema,
            v.description('DataQualityScan related setting.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. Description of the scan. Must be between 1-1024 characters.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. User friendly display name. Must be between 1-256 characters.',
            ),
          ),
        ),
        executionSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1DataScanExecutionSpecSchema,
            v.description(
              'Optional. DataScan execution settings.If not specified, the fields in it will use their default values.',
            ),
          ),
        ),
        executionStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1DataScanExecutionStatusSchema,
            v.description('Output only. Status of the data scan execution.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User-defined labels for the scan.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the scan, of the form: projects/{project}/locations/{location_id}/dataScans/{datascan_id}, where project refers to a project_id or project_number and location_id refers to a GCP region.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
            v.description('Output only. Current state of the DataScan.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['DATA_SCAN_TYPE_UNSPECIFIED', 'DATA_QUALITY', 'DATA_PROFILE']),
            v.description('Output only. The type of DataScan.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the scan was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataTaxonomies: t.procedure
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
    .output(GoogleCloudDataplexV1ListDataTaxonomiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataTaxonomies: t.procedure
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
        dataTaxonomyId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        attributeCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The number of attributes in the DataTaxonomy.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the DataTaxonomy was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the DataTaxonomy.')),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. User friendly display name.')),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User-defined labels for the DataTaxonomy.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the DataTaxonomy, of the form: projects/{project_number}/locations/{location_id}/dataTaxonomies/{data_taxonomy_id}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the dataTaxonomy. This ID will be different if the DataTaxonomy is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the DataTaxonomy was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEntities: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        view: v.optional(v.picklist(['ENTITY_VIEW_UNSPECIFIED', 'TABLES', 'FILESETS'])),
      }),
    )
    .output(GoogleCloudDataplexV1ListEntitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEntities: t.procedure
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
        validateOnly: v.optional(v.boolean()),
        access: v.optional(
          v.pipe(
            GoogleCloudDataplexV1StorageAccessSchema,
            v.description(
              'Output only. Identifies the access mechanism to the entity. Not user settable.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        asset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The ID of the asset associated with the storage location containing the entity data. The entity must be with in the same zone with the asset.',
            ),
          ),
        ),
        catalogEntry: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the associated Data Catalog entry.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        compatibility: v.optional(
          v.pipe(
            GoogleCloudDataplexV1EntityCompatibilityStatusSchema,
            v.description('Output only. Metadata stores that the entity is compatible with.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the entity was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The storage path of the entity data. For Cloud Storage data, this is the fully-qualified path to the entity, such as gs://bucket/path/to/data. For BigQuery data, this is the name of the table resource, such as projects/project_id/datasets/dataset_id/tables/table_id.',
            ),
          ),
        ),
        dataPathPattern: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The set of items within the data path constituting the data in the entity, represented as a glob path. Example: gs://bucket/path/to/data/**/*.csv.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. User friendly longer description text. Must be shorter than or equal to 1024 characters.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Display name must be shorter than or equal to 256 characters.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The etag associated with the entity, which can be retrieved with a GetEntity request. Required for update and delete requests.',
            ),
          ),
        ),
        format: v.optional(
          v.pipe(
            GoogleCloudDataplexV1StorageFormatSchema,
            v.description(
              'Required. Identifies the storage format of the entity data. It does not apply to entities with data stored in BigQuery.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A user-provided entity ID. It is mutable, and will be used as the published table name. Specifying a new ID in an update entity request will override the existing value. The ID must contain only letters (a-z, A-Z), numbers (0-9), and underscores, and consist of 256 or fewer characters.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the entity, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}/entities/{id}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        schema: v.optional(
          v.pipe(
            GoogleCloudDataplexV1SchemaSchema,
            v.description(
              'Required. The description of the data structure and layout. The schema is not included in list responses. It is only included in SCHEMA and FULL entity views of a GetEntity response.',
            ),
          ),
        ),
        system: v.optional(
          v.pipe(
            v.picklist(['STORAGE_SYSTEM_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY']),
            v.description('Required. Immutable. Identifies the storage system of the entity data.'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'TABLE', 'FILESET']),
            v.description('Required. Immutable. The type of entity.'),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated unique ID for the Entity. This ID will be different if the Entity is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the entity was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudDataplexV1EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEnvironments: t.procedure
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
    .output(GoogleCloudDataplexV1ListEnvironmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEnvironments: t.procedure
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
        environmentId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Environment creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the environment.')),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. User friendly display name.')),
        ),
        endpoints: v.optional(
          v.pipe(
            GoogleCloudDataplexV1EnvironmentEndpointsSchema,
            v.description(
              'Output only. URI Endpoints to access sessions associated with the Environment.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        infrastructureSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1EnvironmentInfrastructureSpecSchema,
            v.description('Required. Infrastructure specification for the Environment.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User defined labels for the environment.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the environment, of the form: projects/{project_id}/locations/{location_id}/lakes/{lake_id}/environment/{environment_id}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        sessionSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1EnvironmentSessionSpecSchema,
            v.description('Optional. Configuration for sessions created for this environment.'),
          ),
        ),
        sessionStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1EnvironmentSessionStatusSchema,
            v.description('Output only. Status of sessions created for this environment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
            v.description('Output only. Current state of the environment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the environment. This ID will be different if the environment is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the environment was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentJobs: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDataplexV1ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentLakes: t.procedure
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
    .output(GoogleCloudDataplexV1ListLakesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentLakes: t.procedure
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
        lakeId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        assetStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetStatusSchema,
            v.description('Output only. Aggregated status of the underlying assets of the lake.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the lake was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the lake.')),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. User friendly display name.')),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User-defined labels for the lake.'),
          ),
        ),
        metastore: v.optional(
          v.pipe(
            GoogleCloudDataplexV1LakeMetastoreSchema,
            v.description(
              'Optional. Settings to manage lake and Dataproc Metastore service instance association.',
            ),
          ),
        ),
        metastoreStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1LakeMetastoreStatusSchema,
            v.description('Output only. Metastore status of the lake.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the lake, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        serviceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Service account associated with this lake. This service account must be authorized to access or operate on resources managed by the lake.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
            v.description('Output only. Current state of the lake.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the lake. This ID will be different if the lake is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the lake was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPartitions: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDataplexV1ListPartitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPartitions: t.procedure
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
        validateOnly: v.optional(v.boolean()),
        etag: v.optional(
          v.pipe(v.string(), v.description('Optional. The etag for this partition.')),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The location of the entity data within the partition, for example, gs://bucket/path/to/entity/key1=value1/key2=value2. Or projects//datasets//tables/',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Partition values used in the HTTP URL must be double encoded. For example, url_encode(url_encode(value)) can be used to encode "US:CA/CA#Sunnyvale so that the request URL ends with "/partitions/US%253ACA/CA%2523Sunnyvale". The name field in the response retains the encoded format.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        values: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. Immutable. The set of values representing the partition, which correspond to the partition schema defined in the parent entity.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDataplexV1PartitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSessions: t.procedure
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
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDataplexV1ListSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTasks: t.procedure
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
    .output(GoogleCloudDataplexV1ListTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTasks: t.procedure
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
        taskId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the task was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the task.')),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. User friendly display name.')),
        ),
        executionSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1TaskExecutionSpecSchema,
            v.description('Required. Spec related to how a task is executed.'),
          ),
        ),
        executionStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1TaskExecutionStatusSchema,
            v.description('Output only. Status of the latest task executions.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User-defined labels for the task.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the task, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/ tasks/{task_id}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        notebook: v.optional(
          v.pipe(
            GoogleCloudDataplexV1TaskNotebookTaskConfigSchema,
            v.description('Config related to running scheduled Notebooks.'),
          ),
        ),
        spark: v.optional(
          v.pipe(
            GoogleCloudDataplexV1TaskSparkTaskConfigSchema,
            v.description('Config related to running custom Spark tasks.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
            v.description('Output only. Current state of the task.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        triggerSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1TaskTriggerSpecSchema,
            v.description(
              'Required. Spec related to how often and when a task should be triggered.',
            ),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the task. This ID will be different if the task is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the task was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentZones: t.procedure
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
    .output(GoogleCloudDataplexV1ListZonesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentZones: t.procedure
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
        validateOnly: v.optional(v.boolean()),
        zoneId: v.optional(v.string()),
        assetStatus: v.optional(
          v.pipe(
            GoogleCloudDataplexV1AssetStatusSchema,
            v.description('Output only. Aggregated status of the underlying assets of the zone.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the zone was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the zone.')),
        ),
        discoverySpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1ZoneDiscoverySpecSchema,
            v.description(
              'Optional. Specification of the discovery feature applied to data in this zone.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. User friendly display name.')),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Optional. User defined labels for the zone.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The relative resource name of the zone, of the form: projects/{project_number}/locations/{location_id}/lakes/{lake_id}/zones/{zone_id}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        resourceSpec: v.optional(
          v.pipe(
            GoogleCloudDataplexV1ZoneResourceSpecSchema,
            v.description(
              'Required. Specification of the resources that are referenced by the assets within this zone.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'CREATING', 'DELETING', 'ACTION_REQUIRED']),
            v.description('Output only. Current state of the zone.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'RAW', 'CURATED']),
            v.description('Required. Immutable. The type of the zone.'),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the zone was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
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
        resource: v.string(),
        'options.requestedPolicyVersion': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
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
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            GoogleIamV1PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used:paths: "bindings, etag"',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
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
        resource: v.string(),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
