import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        hierarchyId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          v.description(
            'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
        childAssetId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          v.description('The ID of the child asset to be associated.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        propertyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        assetIds: v.pipe(
          v.pipe(v.array(IDSchema), v.minLength(1), v.maxLength(100)),
          v.description('The IDs of the assets to be associated to the project.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        assetIds: v.pipe(
          v.pipe(v.array(IDSchema), v.minLength(1), v.maxLength(100)),
          v.description('The IDs of the assets to be disassociated from the project.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        entries: v.pipe(
          v.array(BatchGetAssetPropertyAggregatesEntrySchema),
          v.description(
            'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
          ),
        ),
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
      v.object({
        nextToken: v.optional(v.string()),
        entries: v.pipe(
          v.array(BatchGetAssetPropertyValueEntrySchema),
          v.description(
            'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
          ),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        entries: v.pipe(
          v.array(BatchGetAssetPropertyValueHistoryEntrySchema),
          v.description(
            'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
          ),
        ),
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
      v.object({
        entries: v.pipe(
          v.array(PutAssetPropertyValueEntrySchema),
          v.description(
            'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
          ),
        ),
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
      v.object({
        identityType: v.optional(v.picklist(['USER', 'GROUP', 'IAM'])),
        identityId: v.optional(
          v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        resourceType: v.optional(v.picklist(['PORTAL', 'PROJECT'])),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        iamArn: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        accessPolicyIdentity: v.pipe(
          v.partial(
            v.object({
              user: v.intersect([
                UserIdentitySchema,
                v.pipe(v.any(), v.description('An IAM Identity Center user identity.')),
              ]),
              group: v.intersect([
                GroupIdentitySchema,
                v.pipe(v.any(), v.description('An IAM Identity Center group identity.')),
              ]),
              iamUser: v.intersect([
                IAMUserIdentitySchema,
                v.pipe(v.any(), v.description('An IAM user identity.')),
              ]),
              iamRole: v.intersect([
                IAMRoleIdentitySchema,
                v.pipe(v.any(), v.description('An IAM role identity.')),
              ]),
            }),
          ),
          v.description(
            '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          ),
        ),
        accessPolicyResource: v.pipe(
          v.partial(
            v.object({
              portal: v.intersect([
                PortalResourceSchema,
                v.pipe(v.any(), v.description('A portal resource.')),
              ]),
              project: v.intersect([
                ProjectResourceSchema,
                v.pipe(v.any(), v.description('A project resource.')),
              ]),
            }),
          ),
          v.description('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
        ),
        accessPolicyPermission: v.pipe(
          v.picklist(['ADMINISTRATOR', 'VIEWER']),
          v.description(
            'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            ),
          ),
        ),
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
      v.object({
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        assetModelId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        filter: v.optional(v.picklist(['ALL', 'TOP_LEVEL'])),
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
      v.object({
        assetName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A friendly name for the asset.'),
        ),
        assetModelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          v.description('The ID of the asset model from which to create the asset.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            ),
          ),
        ),
        assetDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A description for the asset.'),
          ),
        ),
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
      v.object({
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        assetModelName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A unique, friendly name for the asset model.'),
        ),
        assetModelDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A description for the asset model.'),
          ),
        ),
        assetModelProperties: v.optional(
          v.pipe(
            v.array(AssetModelPropertyDefinitionSchema),
            v.description(
              '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
            ),
          ),
        ),
        assetModelHierarchies: v.optional(
          v.pipe(
            v.array(AssetModelHierarchyDefinitionSchema),
            v.description(
              '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
            ),
          ),
        ),
        assetModelCompositeModels: v.optional(
          v.pipe(
            v.array(AssetModelCompositeModelDefinitionSchema),
            v.description(
              'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            ),
          ),
        ),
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
      v.object({
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        filter: v.optional(
          v.picklist([
            'ALL',
            'PENDING',
            'RUNNING',
            'CANCELLED',
            'FAILED',
            'COMPLETED_WITH_FAILURES',
            'COMPLETED',
          ]),
        ),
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
      v.object({
        jobName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('The unique name that helps identify the job request.'),
        ),
        jobRoleArn: v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
          ),
        ),
        files: v.pipe(
          v.array(FileSchema),
          v.description('The files in the specified Amazon S3 bucket that contain your data.'),
        ),
        errorReportLocation: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                BucketSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
                  ),
                ),
              ]),
              prefix: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The Amazon S3 destination where errors associated with the job creation request are saved.',
          ),
        ),
        jobConfiguration: v.pipe(
          v.partial(
            v.object({
              fileFormat: v.intersect([
                FileFormatSchema,
                v.pipe(v.any(), v.description('The file format of the data in Amazon S3.')),
              ]),
            }),
          ),
          v.description(
            'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
          ),
        ),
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
      v.object({
        projectId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          v.description('The ID of the project in which to create the dashboard.'),
        ),
        dashboardName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A friendly name for the dashboard.'),
        ),
        dashboardDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A description for the dashboard.'),
          ),
        ),
        dashboardDefinition: v.pipe(
          v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(0), v.maxCodePoints(204800)),
          v.description(
            'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            ),
          ),
        ),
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
      v.object({
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        gatewayName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A unique, friendly name for the gateway.'),
        ),
        gatewayPlatform: v.pipe(
          v.partial(
            v.object({
              greengrass: v.intersect([
                GreengrassSchema,
                v.pipe(v.any(), v.description('A gateway that runs on IoT Greengrass.')),
              ]),
              greengrassV2: v.intersect([
                GreengrassV2Schema,
                v.pipe(v.any(), v.description('A gateway that runs on IoT Greengrass V2.')),
              ]),
            }),
          ),
          v.description("Contains a gateway's platform information."),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            ),
          ),
        ),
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
      v.object({
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        portalName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A friendly name for the portal.'),
        ),
        portalDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A description for the portal.'),
          ),
        ),
        portalContactEmail: v.pipe(
          v.pipe(v.string(), v.regex(/[^@]+@[^@]+/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description("The Amazon Web Services administrator's contact email address."),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        portalLogoImageFile: v.optional(
          v.pipe(
            v.partial(
              v.object({
                data: v.intersect([
                  ImageFileDataSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
                    ),
                  ),
                ]),
                type: v.intersect([
                  ImageFileTypeSchema,
                  v.pipe(v.any(), v.description('The file type of the image.')),
                ]),
              }),
            ),
            v.description('Contains an image file.'),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            ),
          ),
        ),
        portalAuthMode: v.optional(
          v.pipe(
            v.picklist(['IAM', 'SSO']),
            v.description(
              '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
            ),
          ),
        ),
        notificationSenderEmail: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^@]+@[^@]+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
            ),
          ),
        ),
        alarms: v.optional(
          v.pipe(
            v.partial(
              v.object({
                alarmRoleArn: v.intersect([
                  ARNSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
                    ),
                  ),
                ]),
                notificationLambdaArn: v.intersect([
                  ARNSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
            ),
          ),
        ),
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
      v.object({
        portalId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          v.description('The ID of the portal in which to create the project.'),
        ),
        projectName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A friendly name for the project.'),
        ),
        projectDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A description for the project.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            ),
          ),
        ),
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
      v.object({
        accessPolicyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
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
      v.object({
        accessPolicyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        accessPolicyIdentity: v.pipe(
          v.partial(
            v.object({
              user: v.intersect([
                UserIdentitySchema,
                v.pipe(v.any(), v.description('An IAM Identity Center user identity.')),
              ]),
              group: v.intersect([
                GroupIdentitySchema,
                v.pipe(v.any(), v.description('An IAM Identity Center group identity.')),
              ]),
              iamUser: v.intersect([
                IAMUserIdentitySchema,
                v.pipe(v.any(), v.description('An IAM user identity.')),
              ]),
              iamRole: v.intersect([
                IAMRoleIdentitySchema,
                v.pipe(v.any(), v.description('An IAM role identity.')),
              ]),
            }),
          ),
          v.description(
            '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          ),
        ),
        accessPolicyResource: v.pipe(
          v.partial(
            v.object({
              portal: v.intersect([
                PortalResourceSchema,
                v.pipe(v.any(), v.description('A portal resource.')),
              ]),
              project: v.intersect([
                ProjectResourceSchema,
                v.pipe(v.any(), v.description('A project resource.')),
              ]),
            }),
          ),
          v.description('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
        ),
        accessPolicyPermission: v.pipe(
          v.picklist(['ADMINISTRATOR', 'VIEWER']),
          v.description(
            'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        accessPolicyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        ),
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        excludeProperties: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        assetName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A friendly name for the asset.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        assetDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A description for the asset.'),
          ),
        ),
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        ),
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
      v.object({
        assetModelId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        excludeProperties: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        assetModelId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        assetModelName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A unique, friendly name for the asset model.'),
        ),
        assetModelDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A description for the asset model.'),
          ),
        ),
        assetModelProperties: v.optional(
          v.pipe(
            v.array(AssetModelPropertySchema),
            v.description(
              '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
            ),
          ),
        ),
        assetModelHierarchies: v.optional(
          v.pipe(
            v.array(AssetModelHierarchySchema),
            v.description(
              '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
            ),
          ),
        ),
        assetModelCompositeModels: v.optional(
          v.pipe(
            v.array(AssetModelCompositeModelSchema),
            v.description(
              'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        assetModelId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        ),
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
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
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
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        dashboardName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A new friendly name for the dashboard.'),
        ),
        dashboardDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A new description for the dashboard.'),
          ),
        ),
        dashboardDefinition: v.pipe(
          v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(0), v.maxCodePoints(204800)),
          v.description(
            'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        ),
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
      v.object({
        gatewayId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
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
      v.object({
        gatewayId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        gatewayName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A unique, friendly name for the gateway.'),
        ),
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
      v.object({
        gatewayId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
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
      v.object({
        portalId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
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
      v.object({
        portalId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        portalName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A new friendly name for the portal.'),
        ),
        portalDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A new description for the portal.'),
          ),
        ),
        portalContactEmail: v.pipe(
          v.pipe(v.string(), v.regex(/[^@]+@[^@]+/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description("The Amazon Web Services administrator's contact email address."),
        ),
        portalLogoImage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.intersect([
                  IDSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of an existing image. Specify this parameter to keep an existing image.',
                    ),
                  ),
                ]),
                file: ImageFileSchema,
              }),
            ),
            v.description(
              '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
            ),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        notificationSenderEmail: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^@]+@[^@]+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The email address that sends alarm notifications.'),
          ),
        ),
        alarms: v.optional(
          v.pipe(
            v.partial(
              v.object({
                alarmRoleArn: v.intersect([
                  ARNSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
                    ),
                  ),
                ]),
                notificationLambdaArn: v.intersect([
                  ARNSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
            ),
          ),
        ),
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
      v.object({
        portalId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        projectName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A new friendly name for the project.'),
        ),
        projectDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A new description for the project.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        ),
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
      v.object({
        alias: v.optional(
          v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
        ),
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        propertyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        propertyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        propertyAlias: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
            v.description(
              '<p>The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the alias is removed from the property.</p>',
            ),
          ),
        ),
        propertyNotificationState: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description(
              '<p>The MQTT notification state (enabled or disabled) for this asset property. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the notification state is set to <code>DISABLED</code>.</p>',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        propertyUnit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the <code>assetModelProperty</code> in the asset model.",
            ),
          ),
        ),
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
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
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
      v.object({
        encryptionType: v.pipe(
          v.picklist(['SITEWISE_DEFAULT_ENCRYPTION', 'KMS_BASED_ENCRYPTION']),
          v.description('The type of encryption used for the encryption configuration.'),
        ),
        kmsKeyId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description(
              'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
            ),
          ),
        ),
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
      v.object({
        gatewayId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        capabilityNamespace: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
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
      v.object({
        loggingOptions: v.pipe(
          v.partial(
            v.object({
              level: v.intersect([
                LoggingLevelSchema,
                v.pipe(v.any(), v.description('The IoT SiteWise logging verbosity level.')),
              ]),
            }),
          ),
          v.description('Contains logging options.'),
        ),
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
      v.object({
        storageType: v.pipe(
          v.picklist(['SITEWISE_DEFAULT_STORAGE', 'MULTI_LAYER_STORAGE']),
          v.description(
            '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
          ),
        ),
        multiLayerStorage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                customerManagedS3Storage: v.intersect([
                  CustomerManagedS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains information about a customer managed Amazon S3 bucket.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about the storage destination.'),
          ),
        ),
        disassociatedDataStorage: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description(
              "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
            ),
          ),
        ),
        retentionPeriod: v.optional(
          v.pipe(
            v.partial(
              v.object({
                numberOfDays: v.intersect([
                  NumberOfDaysSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
                    ),
                  ),
                ]),
                unlimited: v.intersect([
                  UnlimitedSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
            ),
          ),
        ),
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
      v.object({
        alias: v.optional(
          v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
        ),
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        hierarchyId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          v.description(
            'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. You can use the hierarchy ID to identify the correct asset to disassociate. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
        childAssetId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          v.description('The ID of the child asset to disassociate.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        propertyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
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
      v.object({
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        aggregateTypes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AggregateTypeSchema),
          v.minLength(1),
        ),
        resolution: v.pipe(v.string(), v.regex(/1m|1h|1d/), v.codePoints(2)),
        qualities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QualitySchema),
            v.length(1),
          ),
        ),
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        timeOrdering: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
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
      v.object({
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        qualities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QualitySchema),
            v.length(1),
          ),
        ),
        timeOrdering: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        propertyAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        startTimeInSeconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 9223372036854774 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(9223372036854774),
        ),
        startTimeOffsetInNanos: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 999999999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(999999999),
          ),
        ),
        endTimeInSeconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 9223372036854774 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(9223372036854774),
        ),
        endTimeOffsetInNanos: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 999999999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(999999999),
          ),
        ),
        quality: v.picklist(['GOOD', 'BAD', 'UNCERTAIN']),
        intervalInSeconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 320000000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(320000000),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        intervalWindowInSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 320000000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(320000000),
          ),
        ),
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
      v.object({
        assetModelId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        filter: v.optional(v.picklist(['ALL', 'BASE'])),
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        filter: v.optional(v.picklist(['ALL', 'BASE'])),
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        traversalType: v.literal('PATH_TO_ROOT'),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        hierarchyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        traversalDirection: v.optional(v.picklist(['PARENT', 'CHILD'])),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
      v.object({
        portalId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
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
    .input(v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }))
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
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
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
      v.object({
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        ),
        aliasPrefix: v.optional(
          v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
        ),
        timeSeriesType: v.optional(v.picklist(['ASSOCIATED', 'DISASSOCIATED'])),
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
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(0),
          v.maxLength(200),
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
      v.object({
        gatewayId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        capabilityNamespace: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(512),
          ),
          v.description(
            'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
          ),
        ),
        capabilityConfiguration: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(104857600)),
          v.description(
            'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      }),
    )
    .output(UpdateGatewayCapabilityConfigurationResponseSchema),
}
