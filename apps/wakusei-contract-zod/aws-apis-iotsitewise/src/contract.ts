import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ARNSchema,
  AggregateTypeSchema,
  AssetModelCompositeModelDefinitionSchema,
  AssetModelCompositeModelSchema,
  AssetModelHierarchyDefinitionSchema,
  AssetModelHierarchySchema,
  AssetModelPropertyDefinitionSchema,
  AssetModelPropertySchema,
  BatchAssociateProjectAssetsResponseSchema,
  BatchDisassociateProjectAssetsResponseSchema,
  BatchGetAssetPropertyAggregatesEntrySchema,
  BatchGetAssetPropertyAggregatesResponseSchema,
  BatchGetAssetPropertyValueEntrySchema,
  BatchGetAssetPropertyValueHistoryEntrySchema,
  BatchGetAssetPropertyValueHistoryResponseSchema,
  BatchGetAssetPropertyValueResponseSchema,
  BatchPutAssetPropertyValueResponseSchema,
  BucketSchema,
  CreateAccessPolicyResponseSchema,
  CreateAssetModelResponseSchema,
  CreateAssetResponseSchema,
  CreateBulkImportJobResponseSchema,
  CreateDashboardResponseSchema,
  CreateGatewayResponseSchema,
  CreatePortalResponseSchema,
  CreateProjectResponseSchema,
  CustomerManagedS3StorageSchema,
  DeleteAccessPolicyResponseSchema,
  DeleteAssetModelResponseSchema,
  DeleteAssetResponseSchema,
  DeleteDashboardResponseSchema,
  DeletePortalResponseSchema,
  DeleteProjectResponseSchema,
  DescribeAccessPolicyResponseSchema,
  DescribeAssetModelResponseSchema,
  DescribeAssetPropertyResponseSchema,
  DescribeAssetResponseSchema,
  DescribeBulkImportJobResponseSchema,
  DescribeDashboardResponseSchema,
  DescribeDefaultEncryptionConfigurationResponseSchema,
  DescribeGatewayCapabilityConfigurationResponseSchema,
  DescribeGatewayResponseSchema,
  DescribeLoggingOptionsResponseSchema,
  DescribePortalResponseSchema,
  DescribeProjectResponseSchema,
  DescribeStorageConfigurationResponseSchema,
  DescribeTimeSeriesResponseSchema,
  FileFormatSchema,
  FileSchema,
  GetAssetPropertyAggregatesResponseSchema,
  GetAssetPropertyValueHistoryResponseSchema,
  GetAssetPropertyValueResponseSchema,
  GetInterpolatedAssetPropertyValuesResponseSchema,
  GreengrassSchema,
  GreengrassV2Schema,
  GroupIdentitySchema,
  IAMRoleIdentitySchema,
  IAMUserIdentitySchema,
  IDSchema,
  ImageFileDataSchema,
  ImageFileSchema,
  ImageFileTypeSchema,
  ListAccessPoliciesResponseSchema,
  ListAssetModelPropertiesResponseSchema,
  ListAssetModelsResponseSchema,
  ListAssetPropertiesResponseSchema,
  ListAssetRelationshipsResponseSchema,
  ListAssetsResponseSchema,
  ListAssociatedAssetsResponseSchema,
  ListBulkImportJobsResponseSchema,
  ListDashboardsResponseSchema,
  ListGatewaysResponseSchema,
  ListPortalsResponseSchema,
  ListProjectAssetsResponseSchema,
  ListProjectsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTimeSeriesResponseSchema,
  LoggingLevelSchema,
  NumberOfDaysSchema,
  PortalResourceSchema,
  ProjectResourceSchema,
  PutAssetPropertyValueEntrySchema,
  PutDefaultEncryptionConfigurationResponseSchema,
  PutLoggingOptionsResponseSchema,
  PutStorageConfigurationResponseSchema,
  QualitySchema,
  StringSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UnlimitedSchema,
  UntagResourceResponseSchema,
  UpdateAccessPolicyResponseSchema,
  UpdateAssetModelResponseSchema,
  UpdateAssetResponseSchema,
  UpdateDashboardResponseSchema,
  UpdateGatewayCapabilityConfigurationResponseSchema,
  UpdatePortalResponseSchema,
  UpdateProjectResponseSchema,
  UserIdentitySchema,
} from './components'

export const contract = {
  postAssetsAssetIdAssociate: oc
    .route({
      method: 'POST',
      path: '/assets/{assetId}/associate',
      description:
        'Associates a child asset with the given parent asset through a hierarchy defined in the parent asset\'s model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/add-associated-assets.html">Associating assets</a> in the <i>IoT SiteWise User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        hierarchyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .meta({
            description:
              'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        childAssetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .meta({ description: 'The ID of the child asset to be associated.' }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    ),
  postTimeseriesAssociateAliasAssetIdPropertyId: oc
    .route({
      method: 'POST',
      path: '/timeseries/associate/#alias&assetId&propertyId',
      description: 'Associates a time series (data stream) with an asset property.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        alias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1),
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    ),
  postProjectsProjectIdAssetsAssociate: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/assets/associate',
      description: 'Associates a group (batch) of assets with an IoT SiteWise Monitor project.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        assetIds: z
          .array(IDSchema)
          .min(1)
          .max(100)
          .meta({ description: 'The IDs of the assets to be associated to the project.' }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(BatchAssociateProjectAssetsResponseSchema),
  postProjectsProjectIdAssetsDisassociate: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/assets/disassociate',
      description: 'Disassociates a group (batch) of assets from an IoT SiteWise Monitor project.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        assetIds: z
          .array(IDSchema)
          .min(1)
          .max(100)
          .meta({ description: 'The IDs of the assets to be disassociated from the project.' }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(BatchDisassociateProjectAssetsResponseSchema),
  postPropertiesBatchAggregates: oc
    .route({
      method: 'POST',
      path: '/properties/batch/aggregates',
      description:
        'Gets aggregated values (for example, average, minimum, and maximum) for one or more asset properties. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#aggregates">Querying aggregates</a> in the <i>IoT SiteWise User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        entries: z
          .array(BatchGetAssetPropertyAggregatesEntrySchema)
          .meta({
            description:
              'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
          }),
      }),
    )
    .output(BatchGetAssetPropertyAggregatesResponseSchema),
  postPropertiesBatchLatest: oc
    .route({
      method: 'POST',
      path: '/properties/batch/latest',
      description:
        'Gets the current value for one or more asset properties. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#current-values">Querying current values</a> in the <i>IoT SiteWise User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        entries: z
          .array(BatchGetAssetPropertyValueEntrySchema)
          .meta({
            description:
              'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
          }),
      }),
    )
    .output(BatchGetAssetPropertyValueResponseSchema),
  postPropertiesBatchHistory: oc
    .route({
      method: 'POST',
      path: '/properties/batch/history',
      description:
        'Gets the historical values for one or more asset properties. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#historical-values">Querying historical values</a> in the <i>IoT SiteWise User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        entries: z
          .array(BatchGetAssetPropertyValueHistoryEntrySchema)
          .meta({
            description:
              'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
          }),
      }),
    )
    .output(BatchGetAssetPropertyValueHistoryResponseSchema),
  postProperties: oc
    .route({
      method: 'POST',
      path: '/properties',
      description:
        '<p>Sends a list of asset property values to IoT SiteWise. Each value is a timestamp-quality-value (TQV) data point. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/ingest-api.html">Ingesting data using the API</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul> <important> <p>With respect to Unix epoch time, IoT SiteWise accepts only TQVs that have a timestamp of no more than 7 days in the past and no more than 10 minutes in the future. IoT SiteWise rejects timestamps outside of the inclusive range of [-7 days, +10 minutes] and returns a <code>TimestampOutOfRangeException</code> error.</p> <p>For each asset property, IoT SiteWise overwrites TQVs with duplicate timestamps unless the newer TQV has a different quality. For example, if you store a TQV <code>{T1, GOOD, V1}</code>, then storing <code>{T1, GOOD, V2}</code> replaces the existing TQV.</p> </important> <p>IoT SiteWise authorizes access to each <code>BatchPutAssetPropertyValue</code> entry individually. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/security_iam_service-with-iam.html#security_iam_service-with-iam-id-based-policies-batchputassetpropertyvalue-action">BatchPutAssetPropertyValue authorization</a> in the <i>IoT SiteWise User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        entries: z
          .array(PutAssetPropertyValueEntrySchema)
          .meta({
            description:
              'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
          }),
      }),
    )
    .output(BatchPutAssetPropertyValueResponseSchema),
  getAccessPolicies: oc
    .route({
      method: 'GET',
      path: '/access-policies',
      description:
        'Retrieves a paginated list of access policies for an identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user) or an IoT SiteWise Monitor resource (a portal or project).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        identityType: z.enum(['USER', 'GROUP', 'IAM']).exactOptional(),
        identityId: z.string().regex(/\S+/).min(1).max(256).exactOptional(),
        resourceType: z.enum(['PORTAL', 'PROJECT']).exactOptional(),
        resourceId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        iamArn: z.string().regex(/.*/).min(1).max(1600).exactOptional(),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListAccessPoliciesResponseSchema),
  postAccessPolicies: oc
    .route({
      method: 'POST',
      path: '/access-policies',
      description:
        'Creates an access policy that grants the specified identity (IAM Identity Center user, IAM Identity Center group, or IAM user) access to the specified IoT SiteWise Monitor portal or project resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        accessPolicyIdentity: z
          .object({
            user: z
              .intersection(
                UserIdentitySchema,
                z.any().meta({ description: 'An IAM Identity Center user identity.' }),
              )
              .exactOptional(),
            group: z
              .intersection(
                GroupIdentitySchema,
                z.any().meta({ description: 'An IAM Identity Center group identity.' }),
              )
              .exactOptional(),
            iamUser: z
              .intersection(
                IAMUserIdentitySchema,
                z.any().meta({ description: 'An IAM user identity.' }),
              )
              .exactOptional(),
            iamRole: z
              .intersection(
                IAMRoleIdentitySchema,
                z.any().meta({ description: 'An IAM role identity.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          }),
        accessPolicyResource: z
          .object({
            portal: z
              .intersection(
                PortalResourceSchema,
                z.any().meta({ description: 'A portal resource.' }),
              )
              .exactOptional(),
            project: z
              .intersection(
                ProjectResourceSchema,
                z.any().meta({ description: 'A project resource.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.',
          }),
        accessPolicyPermission: z
          .enum(['ADMINISTRATOR', 'VIEWER'])
          .meta({
            description:
              'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateAccessPolicyResponseSchema),
  getAssets: oc
    .route({
      method: 'GET',
      path: '/assets',
      description:
        '<p>Retrieves a paginated list of asset summaries.</p> <p>You can use this operation to do the following:</p> <ul> <li> <p>List assets based on a specific asset model.</p> </li> <li> <p>List top-level assets.</p> </li> </ul> <p>You can\'t use this operation to list all assets. To retrieve summaries for all of your assets, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_ListAssetModels.html">ListAssetModels</a> to get all of your asset model IDs. Then, use ListAssets to get all assets for each asset model.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        filter: z.enum(['ALL', 'TOP_LEVEL']).exactOptional(),
      }),
    )
    .output(ListAssetsResponseSchema),
  postAssets: oc
    .route({
      method: 'POST',
      path: '/assets',
      description:
        'Creates an asset from an existing asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-assets.html">Creating assets</a> in the <i>IoT SiteWise User Guide</i>.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A friendly name for the asset.' }),
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .meta({ description: 'The ID of the asset model from which to create the asset.' }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
        assetDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the asset.' })
          .exactOptional(),
      }),
    )
    .output(CreateAssetResponseSchema),
  getAssetModels: oc
    .route({
      method: 'GET',
      path: '/asset-models',
      description: 'Retrieves a paginated list of summaries of all asset models.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssetModelsResponseSchema),
  postAssetModels: oc
    .route({
      method: 'POST',
      path: '/asset-models',
      description:
        'Creates an asset model from specified property and hierarchy definitions. You create assets from asset models. With asset models, you can easily create assets of the same type that have standardized definitions. Each asset created from a model inherits the asset model\'s property and hierarchy definitions. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/define-models.html">Defining asset models</a> in the <i>IoT SiteWise User Guide</i>.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetModelName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A unique, friendly name for the asset model.' }),
        assetModelDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the asset model.' })
          .exactOptional(),
        assetModelProperties: z
          .array(AssetModelPropertyDefinitionSchema)
          .meta({
            description:
              '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          })
          .exactOptional(),
        assetModelHierarchies: z
          .array(AssetModelHierarchyDefinitionSchema)
          .meta({
            description:
              '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          })
          .exactOptional(),
        assetModelCompositeModels: z
          .array(AssetModelCompositeModelDefinitionSchema)
          .meta({
            description:
              'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateAssetModelResponseSchema),
  getJobs: oc
    .route({
      method: 'GET',
      path: '/jobs',
      description:
        'Retrieves a paginated list of bulk import job requests. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/ListBulkImportJobs.html">List bulk import jobs (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        filter: z
          .enum([
            'ALL',
            'PENDING',
            'RUNNING',
            'CANCELLED',
            'FAILED',
            'COMPLETED_WITH_FAILURES',
            'COMPLETED',
          ])
          .exactOptional(),
      }),
    )
    .output(ListBulkImportJobsResponseSchema),
  postJobs: oc
    .route({
      method: 'POST',
      path: '/jobs',
      description:
        '<p>Defines a job to ingest data to IoT SiteWise from Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/CreateBulkImportJob.html">Create a bulk import job (CLI)</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <important> <p>You must enable IoT SiteWise to export data to Amazon S3 before you create a bulk import job. For more information about how to configure storage settings, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_PutStorageConfiguration.html">PutStorageConfiguration</a>.</p> </important>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        jobName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'The unique name that helps identify the job request.' }),
        jobRoleArn: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1600)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
          }),
        files: z
          .array(FileSchema)
          .meta({
            description: 'The files in the specified Amazon S3 bucket that contain your data.',
          }),
        errorReportLocation: z
          .object({
            bucket: z
              .intersection(
                BucketSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
                  }),
              )
              .exactOptional(),
            prefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The Amazon S3 destination where errors associated with the job creation request are saved.',
          }),
        jobConfiguration: z
          .object({
            fileFormat: z
              .intersection(
                FileFormatSchema,
                z.any().meta({ description: 'The file format of the data in Amazon S3.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
          }),
      }),
    )
    .output(CreateBulkImportJobResponseSchema),
  postDashboards: oc
    .route({
      method: 'POST',
      path: '/dashboards',
      description: 'Creates a dashboard in an IoT SiteWise Monitor project.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .meta({ description: 'The ID of the project in which to create the dashboard.' }),
        dashboardName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A friendly name for the dashboard.' }),
        dashboardDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the dashboard.' })
          .exactOptional(),
        dashboardDefinition: z
          .string()
          .regex(/.+/)
          .min(0)
          .max(204800)
          .meta({
            description:
              'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDashboardResponseSchema),
  get20200301Gateways: oc
    .route({
      method: 'GET',
      path: '/20200301/gateways',
      description: 'Retrieves a paginated list of gateways.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListGatewaysResponseSchema),
  post20200301Gateways: oc
    .route({
      method: 'POST',
      path: '/20200301/gateways',
      description:
        'Creates a gateway, which is a virtual or edge device that delivers industrial data streams from local servers to IoT SiteWise. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/gateway-connector.html">Ingesting data using a gateway</a> in the <i>IoT SiteWise User Guide</i>.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        gatewayName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A unique, friendly name for the gateway.' }),
        gatewayPlatform: z
          .object({
            greengrass: z
              .intersection(
                GreengrassSchema,
                z.any().meta({ description: 'A gateway that runs on IoT Greengrass.' }),
              )
              .exactOptional(),
            greengrassV2: z
              .intersection(
                GreengrassV2Schema,
                z.any().meta({ description: 'A gateway that runs on IoT Greengrass V2.' }),
              )
              .exactOptional(),
          })
          .meta({ description: "Contains a gateway's platform information." }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateGatewayResponseSchema),
  getPortals: oc
    .route({
      method: 'GET',
      path: '/portals',
      description: 'Retrieves a paginated list of IoT SiteWise Monitor portals.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListPortalsResponseSchema),
  postPortals: oc
    .route({
      method: 'POST',
      path: '/portals',
      description:
        '<p>Creates a portal, which can contain projects and dashboards. IoT SiteWise Monitor uses IAM Identity Center or IAM to authenticate portal users and manage user permissions.</p> <note> <p>Before you can sign in to a new portal, you must add at least one identity to that portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/administer-portals.html#portal-change-admins">Adding or removing portal administrators</a> in the <i>IoT SiteWise User Guide</i>.</p> </note>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        portalName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A friendly name for the portal.' }),
        portalDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the portal.' })
          .exactOptional(),
        portalContactEmail: z
          .string()
          .regex(/[^@]+@[^@]+/)
          .min(1)
          .max(255)
          .meta({ description: "The Amazon Web Services administrator's contact email address." }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        portalLogoImageFile: z
          .object({
            data: z
              .intersection(
                ImageFileDataSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
                  }),
              )
              .exactOptional(),
            type: z
              .intersection(
                ImageFileTypeSchema,
                z.any().meta({ description: 'The file type of the image.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains an image file.' })
          .exactOptional(),
        roleArn: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1600)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
        portalAuthMode: z
          .enum(['IAM', 'SSO'])
          .meta({
            description:
              '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
          })
          .exactOptional(),
        notificationSenderEmail: z
          .string()
          .regex(/[^@]+@[^@]+/)
          .min(1)
          .max(255)
          .meta({
            description:
              '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
          })
          .exactOptional(),
        alarms: z
          .object({
            alarmRoleArn: z
              .intersection(
                ARNSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
                  }),
              )
              .exactOptional(),
            notificationLambdaArn: z
              .intersection(
                ARNSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreatePortalResponseSchema),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      description:
        "<p>Creates a project in the specified portal.</p> <note> <p>Make sure that the project name and description don't contain confidential information.</p> </note>",
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        portalId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .meta({ description: 'The ID of the portal in which to create the project.' }),
        projectName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A friendly name for the project.' }),
        projectDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the project.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateProjectResponseSchema),
  getAccessPoliciesAccessPolicyId: oc
    .route({
      method: 'GET',
      path: '/access-policies/{accessPolicyId}',
      description:
        "Describes an access policy, which specifies an identity's access to an IoT SiteWise Monitor portal or project.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        accessPolicyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeAccessPolicyResponseSchema),
  putAccessPoliciesAccessPolicyId: oc
    .route({
      method: 'PUT',
      path: '/access-policies/{accessPolicyId}',
      description:
        "Updates an existing access policy that specifies an identity's access to an IoT SiteWise Monitor portal or project resource.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        accessPolicyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        accessPolicyIdentity: z
          .object({
            user: z
              .intersection(
                UserIdentitySchema,
                z.any().meta({ description: 'An IAM Identity Center user identity.' }),
              )
              .exactOptional(),
            group: z
              .intersection(
                GroupIdentitySchema,
                z.any().meta({ description: 'An IAM Identity Center group identity.' }),
              )
              .exactOptional(),
            iamUser: z
              .intersection(
                IAMUserIdentitySchema,
                z.any().meta({ description: 'An IAM user identity.' }),
              )
              .exactOptional(),
            iamRole: z
              .intersection(
                IAMRoleIdentitySchema,
                z.any().meta({ description: 'An IAM role identity.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          }),
        accessPolicyResource: z
          .object({
            portal: z
              .intersection(
                PortalResourceSchema,
                z.any().meta({ description: 'A portal resource.' }),
              )
              .exactOptional(),
            project: z
              .intersection(
                ProjectResourceSchema,
                z.any().meta({ description: 'A project resource.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.',
          }),
        accessPolicyPermission: z
          .enum(['ADMINISTRATOR', 'VIEWER'])
          .meta({
            description:
              'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateAccessPolicyResponseSchema),
  deleteAccessPoliciesAccessPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/access-policies/{accessPolicyId}',
      description:
        'Deletes an access policy that grants the specified identity access to the specified IoT SiteWise Monitor resource. You can use this operation to revoke access to an IoT SiteWise Monitor resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        accessPolicyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteAccessPolicyResponseSchema),
  getAssetsAssetId: oc
    .route({
      method: 'GET',
      path: '/assets/{assetId}',
      description: 'Retrieves information about an asset.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        excludeProperties: z.stringbool().exactOptional(),
      }),
    )
    .output(DescribeAssetResponseSchema),
  putAssetsAssetId: oc
    .route({
      method: 'PUT',
      path: '/assets/{assetId}',
      description:
        'Updates an asset\'s name. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/update-assets-and-models.html">Updating assets and models</a> in the <i>IoT SiteWise User Guide</i>.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        assetName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A friendly name for the asset.' }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        assetDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the asset.' })
          .exactOptional(),
      }),
    )
    .output(UpdateAssetResponseSchema),
  deleteAssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/assets/{assetId}',
      description:
        '<p>Deletes an asset. This action can\'t be undone. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/delete-assets-and-models.html">Deleting assets and models</a> in the <i>IoT SiteWise User Guide</i>. </p> <note> <p>You can\'t delete an asset that\'s associated to another asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DisassociateAssets.html">DisassociateAssets</a>.</p> </note>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteAssetResponseSchema),
  getAssetModelsAssetModelId: oc
    .route({
      method: 'GET',
      path: '/asset-models/{assetModelId}',
      description: 'Retrieves information about an asset model.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        excludeProperties: z.stringbool().exactOptional(),
      }),
    )
    .output(DescribeAssetModelResponseSchema),
  putAssetModelsAssetModelId: oc
    .route({
      method: 'PUT',
      path: '/asset-models/{assetModelId}',
      description:
        '<p>Updates an asset model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model\'s property and hierarchy definitions. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/update-assets-and-models.html">Updating assets and models</a> in the <i>IoT SiteWise User Guide</i>.</p> <important> <p>This operation overwrites the existing model with the provided model. To avoid deleting your asset model\'s properties or hierarchies, you must include their IDs and definitions in the updated asset model payload. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeAssetModel.html">DescribeAssetModel</a>.</p> <p>If you remove a property from an asset model, IoT SiteWise deletes all previous data for that property. If you remove a hierarchy definition from an asset model, IoT SiteWise disassociates every asset associated with that hierarchy. You can\'t change the type or data type of an existing property.</p> </important>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        assetModelName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A unique, friendly name for the asset model.' }),
        assetModelDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the asset model.' })
          .exactOptional(),
        assetModelProperties: z
          .array(AssetModelPropertySchema)
          .meta({
            description:
              '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          })
          .exactOptional(),
        assetModelHierarchies: z
          .array(AssetModelHierarchySchema)
          .meta({
            description:
              '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          })
          .exactOptional(),
        assetModelCompositeModels: z
          .array(AssetModelCompositeModelSchema)
          .meta({
            description:
              'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateAssetModelResponseSchema),
  deleteAssetModelsAssetModelId: oc
    .route({
      method: 'DELETE',
      path: '/asset-models/{assetModelId}',
      description:
        'Deletes an asset model. This action can\'t be undone. You must delete all assets created from an asset model before you can delete the model. Also, you can\'t delete an asset model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/delete-assets-and-models.html">Deleting assets and models</a> in the <i>IoT SiteWise User Guide</i>.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteAssetModelResponseSchema),
  getDashboardsDashboardId: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardId}',
      description: 'Retrieves information about a dashboard.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        dashboardId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeDashboardResponseSchema),
  putDashboardsDashboardId: oc
    .route({
      method: 'PUT',
      path: '/dashboards/{dashboardId}',
      description: 'Updates an IoT SiteWise Monitor dashboard.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        dashboardId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        dashboardName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A new friendly name for the dashboard.' }),
        dashboardDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A new description for the dashboard.' })
          .exactOptional(),
        dashboardDefinition: z
          .string()
          .regex(/.+/)
          .min(0)
          .max(204800)
          .meta({
            description:
              'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateDashboardResponseSchema),
  deleteDashboardsDashboardId: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardId}',
      description: 'Deletes a dashboard from IoT SiteWise Monitor.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        dashboardId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteDashboardResponseSchema),
  get20200301GatewaysGatewayId: oc
    .route({
      method: 'GET',
      path: '/20200301/gateways/{gatewayId}',
      description: 'Retrieves information about a gateway.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        gatewayId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeGatewayResponseSchema),
  put20200301GatewaysGatewayId: oc
    .route({
      method: 'PUT',
      path: '/20200301/gateways/{gatewayId}',
      description: "Updates a gateway's name.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        gatewayId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        gatewayName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A unique, friendly name for the gateway.' }),
      }),
    ),
  delete20200301GatewaysGatewayId: oc
    .route({
      method: 'DELETE',
      path: '/20200301/gateways/{gatewayId}',
      description:
        "Deletes a gateway from IoT SiteWise. When you delete a gateway, some of the gateway's files remain in your gateway's file system.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        gatewayId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    ),
  getPortalsPortalId: oc
    .route({
      method: 'GET',
      path: '/portals/{portalId}',
      description: 'Retrieves information about a portal.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        portalId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribePortalResponseSchema),
  putPortalsPortalId: oc
    .route({
      method: 'PUT',
      path: '/portals/{portalId}',
      description: 'Updates an IoT SiteWise Monitor portal.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        portalId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        portalName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A new friendly name for the portal.' }),
        portalDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A new description for the portal.' })
          .exactOptional(),
        portalContactEmail: z
          .string()
          .regex(/[^@]+@[^@]+/)
          .min(1)
          .max(255)
          .meta({ description: "The Amazon Web Services administrator's contact email address." }),
        portalLogoImage: z
          .object({
            id: z
              .intersection(
                IDSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ID of an existing image. Specify this parameter to keep an existing image.',
                  }),
              )
              .exactOptional(),
            file: ImageFileSchema.exactOptional(),
          })
          .meta({
            description:
              '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
          })
          .exactOptional(),
        roleArn: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1600)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        notificationSenderEmail: z
          .string()
          .regex(/[^@]+@[^@]+/)
          .min(1)
          .max(255)
          .meta({ description: 'The email address that sends alarm notifications.' })
          .exactOptional(),
        alarms: z
          .object({
            alarmRoleArn: z
              .intersection(
                ARNSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
                  }),
              )
              .exactOptional(),
            notificationLambdaArn: z
              .intersection(
                ARNSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdatePortalResponseSchema),
  deletePortalsPortalId: oc
    .route({
      method: 'DELETE',
      path: '/portals/{portalId}',
      description: 'Deletes a portal from IoT SiteWise Monitor.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        portalId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeletePortalResponseSchema),
  getProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}',
      description: 'Retrieves information about a project.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeProjectResponseSchema),
  putProjectsProjectId: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}',
      description: 'Updates an IoT SiteWise Monitor project.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        projectName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A new friendly name for the project.' }),
        projectDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A new description for the project.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateProjectResponseSchema),
  deleteProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}',
      description: 'Deletes a project from IoT SiteWise Monitor.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteProjectResponseSchema),
  postTimeseriesDelete: oc
    .route({
      method: 'POST',
      path: '/timeseries/delete/',
      description:
        "<p>Deletes a time series (data stream). If you delete a time series that's associated with an asset property, the asset property still exists, but the time series will no longer be associated with this asset property.</p> <p>To identify a time series, do one of the following:</p> <ul> <li> <p>If the time series isn't associated with an asset property, specify the <code>alias</code> of the time series.</p> </li> <li> <p>If the time series is associated with an asset property, specify one of the following: </p> <ul> <li> <p>The <code>alias</code> of the time series.</p> </li> <li> <p>The <code>assetId</code> and <code>propertyId</code> that identifies the asset property.</p> </li> </ul> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        alias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .exactOptional(),
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    ),
  getAssetsAssetIdPropertiesPropertyId: oc
    .route({
      method: 'GET',
      path: '/assets/{assetId}/properties/{propertyId}',
      description:
        '<p>Retrieves information about an asset property.</p> <note> <p>When you call this operation for an attribute property, this response includes the default attribute value that you define in the asset model. If you update the default value in the model, this operation\'s response includes the new default value.</p> </note> <p>This operation doesn\'t return the value of the asset property. To get the value of an asset property, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_GetAssetPropertyValue.html">GetAssetPropertyValue</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeAssetPropertyResponseSchema),
  putAssetsAssetIdPropertiesPropertyId: oc
    .route({
      method: 'PUT',
      path: '/assets/{assetId}/properties/{propertyId}',
      description:
        "<p>Updates an asset property's alias and notification state.</p> <important> <p>This operation overwrites the property's existing alias and notification state. To keep your existing property's alias or notification state, you must include the existing values in the UpdateAssetProperty request. For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeAssetProperty.html\">DescribeAssetProperty</a>.</p> </important>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        propertyAlias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .meta({
            description:
              '<p>The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the alias is removed from the property.</p>',
          })
          .exactOptional(),
        propertyNotificationState: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description:
              '<p>The MQTT notification state (enabled or disabled) for this asset property. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the notification state is set to <code>DISABLED</code>.</p>',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        propertyUnit: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the <code>assetModelProperty</code> in the asset model.",
          })
          .exactOptional(),
      }),
    ),
  getJobsJobId: oc
    .route({
      method: 'GET',
      path: '/jobs/{jobId}',
      description:
        'Retrieves information about a bulk import job request. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/DescribeBulkImportJob.html">Describe a bulk import job (CLI)</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        jobId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeBulkImportJobResponseSchema),
  getConfigurationAccountEncryption: oc
    .route({
      method: 'GET',
      path: '/configuration/account/encryption',
      description:
        'Retrieves information about the default encryption configuration for the Amazon Web Services account in the default or specified Region. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/key-management.html">Key management</a> in the <i>IoT SiteWise User Guide</i>.',
      successDescription: 'Success',
    })
    .output(DescribeDefaultEncryptionConfigurationResponseSchema),
  postConfigurationAccountEncryption: oc
    .route({
      method: 'POST',
      path: '/configuration/account/encryption',
      description:
        'Sets the default encryption configuration for the Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/key-management.html">Key management</a> in the <i>IoT SiteWise User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        encryptionType: z
          .enum(['SITEWISE_DEFAULT_ENCRYPTION', 'KMS_BASED_ENCRYPTION'])
          .meta({ description: 'The type of encryption used for the encryption configuration.' }),
        kmsKeyId: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(PutDefaultEncryptionConfigurationResponseSchema),
  get20200301GatewaysGatewayIdCapabilityCapabilityNamespace: oc
    .route({
      method: 'GET',
      path: '/20200301/gateways/{gatewayId}/capability/{capabilityNamespace}',
      description:
        'Retrieves information about a gateway capability configuration. Each gateway capability defines data sources for a gateway. A capability configuration can contain multiple data source configurations. If you define OPC-UA sources for a gateway in the IoT SiteWise console, all of your OPC-UA sources are stored in one capability configuration. To list all capability configurations for a gateway, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGateway.html">DescribeGateway</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        gatewayId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        capabilityNamespace: z
          .string()
          .regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
          .min(1)
          .max(512),
      }),
    )
    .output(DescribeGatewayCapabilityConfigurationResponseSchema),
  getLogging: oc
    .route({
      method: 'GET',
      path: '/logging',
      description: 'Retrieves the current IoT SiteWise logging options.',
      successDescription: 'Success',
    })
    .output(DescribeLoggingOptionsResponseSchema),
  putLogging: oc
    .route({
      method: 'PUT',
      path: '/logging',
      description: 'Sets logging options for IoT SiteWise.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        loggingOptions: z
          .object({
            level: z
              .intersection(
                LoggingLevelSchema,
                z.any().meta({ description: 'The IoT SiteWise logging verbosity level.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains logging options.' }),
      }),
    )
    .output(PutLoggingOptionsResponseSchema),
  getConfigurationAccountStorage: oc
    .route({
      method: 'GET',
      path: '/configuration/account/storage',
      description: 'Retrieves information about the storage configuration for IoT SiteWise.',
      successDescription: 'Success',
    })
    .output(DescribeStorageConfigurationResponseSchema),
  postConfigurationAccountStorage: oc
    .route({
      method: 'POST',
      path: '/configuration/account/storage',
      description: 'Configures storage settings for IoT SiteWise.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        storageType: z
          .enum(['SITEWISE_DEFAULT_STORAGE', 'MULTI_LAYER_STORAGE'])
          .meta({
            description:
              '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
          }),
        multiLayerStorage: z
          .object({
            customerManagedS3Storage: z
              .intersection(
                CustomerManagedS3StorageSchema,
                z
                  .any()
                  .meta({
                    description: 'Contains information about a customer managed Amazon S3 bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about the storage destination.' })
          .exactOptional(),
        disassociatedDataStorage: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description:
              "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
          })
          .exactOptional(),
        retentionPeriod: z
          .object({
            numberOfDays: z
              .intersection(
                NumberOfDaysSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
                  }),
              )
              .exactOptional(),
            unlimited: z
              .intersection(
                UnlimitedSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
          })
          .exactOptional(),
      }),
    )
    .output(PutStorageConfigurationResponseSchema),
  getTimeseriesDescribe: oc
    .route({
      method: 'GET',
      path: '/timeseries/describe/',
      description:
        "<p>Retrieves information about a time series (data stream).</p> <p>To identify a time series, do one of the following:</p> <ul> <li> <p>If the time series isn't associated with an asset property, specify the <code>alias</code> of the time series.</p> </li> <li> <p>If the time series is associated with an asset property, specify one of the following: </p> <ul> <li> <p>The <code>alias</code> of the time series.</p> </li> <li> <p>The <code>assetId</code> and <code>propertyId</code> that identifies the asset property.</p> </li> </ul> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        alias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .exactOptional(),
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
      }),
    )
    .output(DescribeTimeSeriesResponseSchema),
  postAssetsAssetIdDisassociate: oc
    .route({
      method: 'POST',
      path: '/assets/{assetId}/disassociate',
      description:
        "Disassociates a child asset from the given parent asset through a hierarchy defined in the parent asset's model.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        hierarchyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .meta({
            description:
              'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. You can use the hierarchy ID to identify the correct asset to disassociate. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        childAssetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .meta({ description: 'The ID of the child asset to disassociate.' }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    ),
  postTimeseriesDisassociateAliasAssetIdPropertyId: oc
    .route({
      method: 'POST',
      path: '/timeseries/disassociate/#alias&assetId&propertyId',
      description: 'Disassociates a time series (data stream) from an asset property.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        alias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1),
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    ),
  getPropertiesAggregatesAggregateTypesResolutionStartDateEndDate: oc
    .route({
      method: 'GET',
      path: '/properties/aggregates#aggregateTypes&resolution&startDate&endDate',
      description:
        '<p>Gets aggregated values for an asset property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#aggregates">Querying aggregates</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyAlias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        aggregateTypes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AggregateTypeSchema).min(1),
        ),
        resolution: z
          .string()
          .regex(/1m|1h|1d/)
          .length(2),
        qualities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QualitySchema).length(1),
          )
          .exactOptional(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
        timeOrdering: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(GetAssetPropertyAggregatesResponseSchema),
  getPropertiesLatest: oc
    .route({
      method: 'GET',
      path: '/properties/latest',
      description:
        '<p>Gets an asset property\'s current value. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#current-values">Querying current values</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyAlias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
      }),
    )
    .output(GetAssetPropertyValueResponseSchema),
  getPropertiesHistory: oc
    .route({
      method: 'GET',
      path: '/properties/history',
      description:
        '<p>Gets the history of an asset property\'s values. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/query-industrial-data.html#historical-values">Querying historical values</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyAlias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        qualities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QualitySchema).length(1),
          )
          .exactOptional(),
        timeOrdering: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(GetAssetPropertyValueHistoryResponseSchema),
  getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType: oc
    .route({
      method: 'GET',
      path: '/properties/interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type',
      description:
        '<p>Get interpolated values for an asset property for a specified time interval, during a period of time. If your time series is missing data points during the specified time interval, you can use interpolation to estimate the missing data.</p> <p>For example, you can use this operation to return the interpolated temperature values for a wind turbine every 24 hours over a duration of 7 days.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        propertyAlias: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        startTimeInSeconds: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(9223372036854774),
        ),
        startTimeOffsetInNanos: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(999999999),
          )
          .exactOptional(),
        endTimeInSeconds: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(9223372036854774),
        ),
        endTimeOffsetInNanos: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(999999999),
          )
          .exactOptional(),
        quality: z.enum(['GOOD', 'BAD', 'UNCERTAIN']),
        intervalInSeconds: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(320000000),
        ),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        type: z.string().min(1).max(256),
        intervalWindowInSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(320000000),
          )
          .exactOptional(),
      }),
    )
    .output(GetInterpolatedAssetPropertyValuesResponseSchema),
  getAssetModelsAssetModelIdProperties: oc
    .route({
      method: 'GET',
      path: '/asset-models/{assetModelId}/properties',
      description:
        'Retrieves a paginated list of properties associated with an asset model. If you update properties associated with the model before you finish listing all the properties, you need to start all over again.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        filter: z.enum(['ALL', 'BASE']).exactOptional(),
      }),
    )
    .output(ListAssetModelPropertiesResponseSchema),
  getAssetsAssetIdProperties: oc
    .route({
      method: 'GET',
      path: '/assets/{assetId}/properties',
      description:
        'Retrieves a paginated list of properties associated with an asset. If you update properties associated with the model before you finish listing all the properties, you need to start all over again.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        filter: z.enum(['ALL', 'BASE']).exactOptional(),
      }),
    )
    .output(ListAssetPropertiesResponseSchema),
  getAssetsAssetIdAssetRelationshipsTraversalType: oc
    .route({
      method: 'GET',
      path: '/assets/{assetId}/assetRelationships#traversalType',
      description:
        "Retrieves a paginated list of asset relationships for an asset. You can use this operation to identify an asset's root asset and all associated assets between that asset and its root.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        traversalType: z.literal('PATH_TO_ROOT'),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssetRelationshipsResponseSchema),
  getAssetsAssetIdHierarchies: oc
    .route({
      method: 'GET',
      path: '/assets/{assetId}/hierarchies',
      description:
        "<p>Retrieves a paginated list of associated assets.</p> <p>You can use this operation to do the following:</p> <ul> <li> <p>List child assets associated to a parent asset by a hierarchy that you specify.</p> </li> <li> <p>List an asset's parent asset.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        hierarchyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        traversalDirection: z.enum(['PARENT', 'CHILD']).exactOptional(),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssociatedAssetsResponseSchema),
  getDashboardsProjectId: oc
    .route({
      method: 'GET',
      path: '/dashboards#projectId',
      description: 'Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListDashboardsResponseSchema),
  getProjectsProjectIdAssets: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/assets',
      description:
        'Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListProjectAssetsResponseSchema),
  getProjectsPortalId: oc
    .route({
      method: 'GET',
      path: '/projects#portalId',
      description: 'Retrieves a paginated list of projects for an IoT SiteWise Monitor portal.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        portalId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    )
    .output(ListProjectsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags#resourceArn',
      description: 'Retrieves the list of tags for an IoT SiteWise resource.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string().min(1).max(1011) }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags#resourceArn',
      description:
        "Adds tags to an IoT SiteWise resource. If a tag already exists for the resource, this operation updates the tag's value.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(1).max(1011),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      }),
    )
    .output(TagResourceResponseSchema),
  getTimeseries: oc
    .route({
      method: 'GET',
      path: '/timeseries/',
      description: 'Retrieves a paginated list of time series (data streams).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        assetId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        aliasPrefix: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .exactOptional(),
        timeSeriesType: z.enum(['ASSOCIATED', 'DISASSOCIATED']).exactOptional(),
      }),
    )
    .output(ListTimeSeriesResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags#resourceArn&tagKeys',
      description: 'Removes a tag from an IoT SiteWise resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(1).max(1011),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(0).max(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  post20200301GatewaysGatewayIdCapability: oc
    .route({
      method: 'POST',
      path: '/20200301/gateways/{gatewayId}/capability',
      description:
        'Updates a gateway capability configuration or defines a new capability configuration. Each gateway capability defines data sources for a gateway. A capability configuration can contain multiple data source configurations. If you define OPC-UA sources for a gateway in the IoT SiteWise console, all of your OPC-UA sources are stored in one capability configuration. To list all capability configurations for a gateway, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGateway.html">DescribeGateway</a>.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        gatewayId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        capabilityNamespace: z
          .string()
          .regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
          .min(1)
          .max(512)
          .meta({
            description:
              'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
          }),
        capabilityConfiguration: z
          .string()
          .min(1)
          .max(104857600)
          .meta({
            description:
              'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      }),
    )
    .output(UpdateGatewayCapabilityConfigurationResponseSchema),
}
