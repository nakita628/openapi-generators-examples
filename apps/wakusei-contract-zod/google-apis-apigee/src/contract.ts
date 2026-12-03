import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleApiHttpBodySchema,
  GoogleCloudApigeeV1AddonsConfigSchema,
  GoogleCloudApigeeV1AliasSchema,
  GoogleCloudApigeeV1ApiCategorySchema,
  GoogleCloudApigeeV1ApiProductSchema,
  GoogleCloudApigeeV1ApiProxyRevisionSchema,
  GoogleCloudApigeeV1ApiResponseWrapperSchema,
  GoogleCloudApigeeV1AsyncQuerySchema,
  GoogleCloudApigeeV1AttributeSchema,
  GoogleCloudApigeeV1AttributesSchema,
  GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema,
  GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema,
  GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema,
  GoogleCloudApigeeV1CredentialSchema,
  GoogleCloudApigeeV1CustomReportMetricSchema,
  GoogleCloudApigeeV1CustomReportSchema,
  GoogleCloudApigeeV1DataCollectorSchema,
  GoogleCloudApigeeV1DatastoreConfigSchema,
  GoogleCloudApigeeV1DatastoreSchema,
  GoogleCloudApigeeV1DateRangeSchema,
  GoogleCloudApigeeV1DebugSessionSchema,
  GoogleCloudApigeeV1DeploymentChangeReportSchema,
  GoogleCloudApigeeV1DeploymentSchema,
  GoogleCloudApigeeV1DeveloperAppKeySchema,
  GoogleCloudApigeeV1DeveloperAppSchema,
  GoogleCloudApigeeV1DeveloperBalanceSchema,
  GoogleCloudApigeeV1DeveloperSchema,
  GoogleCloudApigeeV1DeveloperSubscriptionSchema,
  GoogleCloudApigeeV1ExportSchema,
  GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema,
  GoogleCloudApigeeV1GenerateUploadUrlResponseSchema,
  GoogleCloudApigeeV1GraphQLOperationGroupSchema,
  GoogleCloudApigeeV1KeyValueEntrySchema,
  GoogleCloudApigeeV1KeyValueMapSchema,
  GoogleCloudApigeeV1KeystoreSchema,
  GoogleCloudApigeeV1ListApiCategoriesResponseSchema,
  GoogleCloudApigeeV1ListApiProductsResponseSchema,
  GoogleCloudApigeeV1ListApiProxiesResponseSchema,
  GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema,
  GoogleCloudApigeeV1ListAsyncQueriesResponseSchema,
  GoogleCloudApigeeV1ListCustomReportsResponseSchema,
  GoogleCloudApigeeV1ListDataCollectorsResponseSchema,
  GoogleCloudApigeeV1ListDatastoresResponseSchema,
  GoogleCloudApigeeV1ListDebugSessionsResponseSchema,
  GoogleCloudApigeeV1ListDeploymentsResponseSchema,
  GoogleCloudApigeeV1ListDeveloperAppsResponseSchema,
  GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema,
  GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema,
  GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema,
  GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema,
  GoogleCloudApigeeV1ListExportsResponseSchema,
  GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema,
  GoogleCloudApigeeV1ListInstancesResponseSchema,
  GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema,
  GoogleCloudApigeeV1ListNatAddressesResponseSchema,
  GoogleCloudApigeeV1ListOfDevelopersResponseSchema,
  GoogleCloudApigeeV1ListOrganizationsResponseSchema,
  GoogleCloudApigeeV1ListRatePlansResponseSchema,
  GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema,
  GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema,
  GoogleCloudApigeeV1ListSecurityProfilesResponseSchema,
  GoogleCloudApigeeV1ListSecurityReportsResponseSchema,
  GoogleCloudApigeeV1ListSharedFlowsResponseSchema,
  GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema,
  GoogleCloudApigeeV1MetricAggregationSchema,
  GoogleCloudApigeeV1OperationGroupSchema,
  GoogleCloudApigeeV1OrganizationProjectMappingSchema,
  GoogleCloudApigeeV1PropertiesSchema,
  GoogleCloudApigeeV1QueryMetricSchema,
  GoogleCloudApigeeV1QueryTabularStatsResponseSchema,
  GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema,
  GoogleCloudApigeeV1RatePlanSchema,
  GoogleCloudApigeeV1RateRangeSchema,
  GoogleCloudApigeeV1ReferenceSchema,
  GoogleCloudApigeeV1ReportInstanceStatusResponseSchema,
  GoogleCloudApigeeV1ReportPropertySchema,
  GoogleCloudApigeeV1ResourceFileSchema,
  GoogleCloudApigeeV1ResourceStatusSchema,
  GoogleCloudApigeeV1RevenueShareRangeSchema,
  GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema,
  GoogleCloudApigeeV1SecurityReportQueryMetricSchema,
  GoogleCloudApigeeV1SecurityReportSchema,
  GoogleCloudApigeeV1SharedFlowRevisionSchema,
  GoogleCloudApigeeV1SubscriptionSchema,
  GoogleCloudApigeeV1SyncAuthorizationSchema,
  GoogleCloudApigeeV1TargetServerSchema,
  GoogleCloudApigeeV1TestDatastoreResponseSchema,
  GoogleCloudApigeeV1TlsInfoSchema,
  GoogleCloudApigeeV1TraceConfigOverrideSchema,
  GoogleCloudApigeeV1TraceSamplingConfigSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleTypeIntervalSchema,
  GoogleTypeMoneySchema,
} from './components'

export const contract = {
  postV1Organizations: oc
    .route({
      method: 'POST',
      path: '/v1/organizations',
      tags: ['organizations'],
      description:
        'Creates an Apigee organization. See [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        parent: z.string().exactOptional(),
        addonsConfig: GoogleCloudApigeeV1AddonsConfigSchema.exactOptional(),
        analyticsRegion: z
          .string()
          .meta({
            description:
              'Required. DEPRECATED: This field will be deprecated once Apigee supports DRZ. Primary Google Cloud region for analytics data storage. For valid values, see [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
          })
          .exactOptional(),
        apiConsumerDataEncryptionKeyName: z
          .string()
          .meta({
            description:
              'Cloud KMS key name used for encrypting API consumer data. Required for US/EU regions when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION` or the region is not US/EU, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
          })
          .exactOptional(),
        apiConsumerDataLocation: z
          .string()
          .meta({
            description:
              'This field is needed only for customers with control plane in US or EU. Apigee stores some control plane data only in single region. This field determines which single region Apigee should use. For example: "us-west1" when control plane is in US or "europe-west2" when control plane is in EU.',
          })
          .exactOptional(),
        apigeeProjectId: z
          .string()
          .meta({
            description:
              'Output only. Apigee Project ID associated with the organization. Use this project to allowlist Apigee in the Service Attachment when using private service connect with Apigee.',
            readOnly: true,
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({ description: 'Not used by Apigee.' })
          .exactOptional(),
        authorizedNetwork: z
          .string()
          .meta({
            description:
              'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Valid only when [RuntimeType](#RuntimeType) is set to `CLOUD`. The value must be set before the creation of a runtime instance and can be updated only when there are no runtime instances. For example: `default`. Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork` **Note:** Not supported for Apigee hybrid.',
          })
          .exactOptional(),
        billingType: z
          .enum(['BILLING_TYPE_UNSPECIFIED', 'SUBSCRIPTION', 'EVALUATION', 'PAYG'])
          .meta({
            description:
              'Billing type of the Apigee organization. See [Apigee pricing](https://cloud.google.com/apigee/pricing).',
          })
          .exactOptional(),
        caCertificate: z
          .string()
          .meta({
            description:
              'Output only. Base64-encoded public certificate for the root CA of the Apigee organization. Valid only when [RuntimeType](#RuntimeType) is `CLOUD`.',
            readOnly: true,
          })
          .exactOptional(),
        controlPlaneEncryptionKeyName: z
          .string()
          .meta({
            description:
              'Cloud KMS key name used for encrypting control plane data that is stored in a multi region. Required when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION`, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
          })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({
            description:
              'Output only. Time that the Apigee organization was created in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        customerName: z.string().meta({ description: 'Not used by Apigee.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the Apigee organization.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Display name for the Apigee organization. Unused, but reserved for future use.',
          })
          .exactOptional(),
        environments: z
          .array(z.string())
          .meta({
            description: 'Output only. List of environments in the Apigee organization.',
            readOnly: true,
          })
          .exactOptional(),
        expiresAt: z
          .string()
          .meta({
            description:
              'Output only. Time that the Apigee organization is scheduled for deletion.',
            readOnly: true,
          })
          .exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. Time that the Apigee organization was last modified in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. Name of the Apigee organization.', readOnly: true })
          .exactOptional(),
        portalDisabled: z
          .boolean()
          .meta({ description: 'Configuration for the Portals settings.' })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Output only. Project ID associated with the Apigee organization.',
            readOnly: true,
          })
          .exactOptional(),
        properties: GoogleCloudApigeeV1PropertiesSchema.exactOptional(),
        runtimeDatabaseEncryptionKeyName: z
          .string()
          .meta({
            description:
              'Cloud KMS key name used for encrypting the data that is stored and replicated across runtime instances. Update is not allowed after the organization is created. Required when [RuntimeType](#RuntimeType) is `CLOUD`. If not specified when [RuntimeType](#RuntimeType) is `TRIAL`, a Google-Managed encryption key will be used. For example: "projects/foo/locations/us/keyRings/bar/cryptoKeys/baz". **Note:** Not supported for Apigee hybrid.',
          })
          .exactOptional(),
        runtimeType: z
          .enum(['RUNTIME_TYPE_UNSPECIFIED', 'CLOUD', 'HYBRID'])
          .meta({
            description:
              'Required. Runtime type of the Apigee organization based on the Apigee subscription purchased.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])
          .meta({
            description:
              'Output only. State of the organization. Values other than ACTIVE means the resource is not ready to use.',
            readOnly: true,
          })
          .exactOptional(),
        subscriptionType: z
          .enum(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'PAID', 'TRIAL'])
          .meta({
            description:
              'Output only. DEPRECATED: This will eventually be replaced by BillingType. Subscription type of the Apigee organization. Valid values include trial (free, limited, and for evaluation purposes only) or paid (full subscription has been purchased). See [Apigee pricing](https://cloud.google.com/apigee/pricing/).',
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'TYPE_TRIAL', 'TYPE_PAID', 'TYPE_INTERNAL'])
          .meta({ description: 'Not used by Apigee.' })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1InstanceReportStatus: oc
    .route({
      method: 'POST',
      path: '/v1/{instance}:reportStatus',
      tags: ['organizations'],
      description: 'Reports the latest status for a runtime instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        instance: z.string(),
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
        instanceUid: z
          .string()
          .meta({
            description:
              'A unique ID for the instance which is guaranteed to be unique in case the user installs multiple hybrid runtimes with the same instance ID.',
          })
          .exactOptional(),
        reportTime: z
          .string()
          .meta({
            description:
              "The time the report was generated in the runtime. Used to prevent an old status from overwriting a newer one. An instance should space out it's status reports so that clock skew does not play a factor.",
          })
          .exactOptional(),
        resources: z
          .array(GoogleCloudApigeeV1ResourceStatusSchema)
          .meta({ description: 'Status for config resources' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ReportInstanceStatusResponseSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['organizations'],
      description: 'Gets a category on the portal.',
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
        format: z.enum(['INGRESS_CONFIG_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
        envgroupHostname: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        realtime: z.stringbool().exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        sortby: z.string().exactOptional(),
        timeRange: z.string().exactOptional(),
        timeUnit: z.string().exactOptional(),
        topk: z.string().exactOptional(),
        tsAscending: z.stringbool().exactOptional(),
        tzo: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiCategorySchema),
  postV1Name: oc
    .route({
      method: 'POST',
      path: '/v1/{name}',
      tags: ['organizations'],
      description:
        'Updates a shared flow revision. This operation is only allowed on revisions which have never been deployed. After deployment a revision becomes immutable, even if it becomes undeployed. The payload is a ZIP-formatted shared flow. Content type must be either multipart/form-data or application/octet-stream.',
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
        validate: z.stringbool().exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'The HTTP Content-Type header value specifying the content type of the body.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The HTTP request/response body as raw binary.' })
          .exactOptional(),
        extensions: z
          .array(
            z.record(
              z.string(),
              z
                .any()
                .meta({
                  description: 'Properties of the object. Contains field @type with type URL.',
                }),
            ),
          )
          .meta({
            description:
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1SharedFlowRevisionSchema),
  putV1Name: oc
    .route({
      method: 'PUT',
      path: '/v1/{name}',
      tags: ['organizations'],
      description: 'Update an existing custom report definition',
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
        ignoreExpiryValidation: z.stringbool().exactOptional(),
        ignoreNewlineValidation: z.stringbool().exactOptional(),
        chartType: z
          .string()
          .meta({ description: 'This field contains the chart type for the report' })
          .exactOptional(),
        comments: z
          .array(z.string())
          .meta({
            description:
              'Legacy field: not used. This field contains a list of comments associated with custom report',
          })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({
            description: 'Output only. Unix time when the app was created json key: createdAt',
            readOnly: true,
          })
          .exactOptional(),
        dimensions: z
          .array(z.string())
          .meta({ description: 'This contains the list of dimensions for the report' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'This is the display name for the report' })
          .exactOptional(),
        environment: z
          .string()
          .meta({ description: 'Output only. Environment name', readOnly: true })
          .exactOptional(),
        filter: z
          .string()
          .meta({ description: 'This field contains the filter expression' })
          .exactOptional(),
        fromTime: z
          .string()
          .meta({ description: 'Legacy field: not used. Contains the from time for the report' })
          .exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
            readOnly: true,
          })
          .exactOptional(),
        lastViewedAt: z
          .string()
          .meta({
            description: 'Output only. Last viewed time of this entity as milliseconds since epoch',
            readOnly: true,
          })
          .exactOptional(),
        limit: z
          .string()
          .meta({
            description:
              'Legacy field: not used This field contains the limit for the result retrieved',
          })
          .exactOptional(),
        metrics: z
          .array(GoogleCloudApigeeV1CustomReportMetricSchema)
          .meta({ description: 'Required. This contains the list of metrics' })
          .exactOptional(),
        offset: z
          .string()
          .meta({
            description: 'Legacy field: not used. This field contains the offset for the data',
          })
          .exactOptional(),
        organization: z
          .string()
          .meta({ description: 'Output only. Organization name', readOnly: true })
          .exactOptional(),
        properties: z
          .array(GoogleCloudApigeeV1ReportPropertySchema)
          .meta({ description: 'This field contains report properties such as ui metadata etc.' })
          .exactOptional(),
        sortByCols: z
          .array(z.string())
          .meta({
            description: 'Legacy field: not used much. Contains the list of sort by columns',
          })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({
            description:
              'Legacy field: not used much. Contains the sort order for the sort columns',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Legacy field: not used. This field contains a list of tags associated with custom report',
          })
          .exactOptional(),
        timeUnit: z
          .string()
          .meta({ description: 'This field contains the time unit of aggregation for the report' })
          .exactOptional(),
        toTime: z
          .string()
          .meta({ description: 'Legacy field: not used. Contains the end time for the report' })
          .exactOptional(),
        topk: z
          .string()
          .meta({
            description:
              'Legacy field: not used. This field contains the top k parameter value for restricting the result',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1CustomReportSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['organizations'],
      description: 'Deletes a category from the portal.',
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
        retention: z.enum(['DELETION_RETENTION_UNSPECIFIED', 'MINIMUM']).exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiResponseWrapperSchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['organizations'],
      description: 'Updates a category on the portal.',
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
        id: z.string().meta({ description: 'ID of the category (a UUID).' }).exactOptional(),
        siteId: z.string().meta({ description: 'Name of the portal.' }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Time the category was last modified in milliseconds since epoch.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiCategorySchema),
  postV1NameAttributes: oc
    .route({
      method: 'POST',
      path: '/v1/{name}/attributes',
      tags: ['organizations'],
      description:
        'Updates attributes for a developer app. This API replaces the current attributes with those specified in the request.',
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
        attribute: z
          .array(GoogleCloudApigeeV1AttributeSchema)
          .meta({ description: 'List of attributes.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1AttributesSchema),
  getV1NameCertificate: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/certificate',
      tags: ['organizations'],
      description: 'Gets the certificate from an alias in PEM-encoded form.',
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
    .output(GoogleApiHttpBodySchema),
  getV1NameCsr: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/csr',
      tags: ['organizations'],
      description:
        'Generates a PKCS #10 Certificate Signing Request for the private key in an alias.',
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
    .output(GoogleApiHttpBodySchema),
  deleteV1NameData: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}/data',
      tags: ['organizations'],
      description:
        'Deletes the data from a debug session. This does not cancel the debug session or prevent further data from being collected if the session is still active in runtime pods.',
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
    .output(GoogleProtobufEmptySchema),
  getV1NameDeployments: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/deployments',
      tags: ['organizations'],
      description:
        'Gets the deployment of a shared flow revision and actual state reported by runtime pods.',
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
    .output(GoogleCloudApigeeV1DeploymentSchema),
  postV1NameDeployments: oc
    .route({
      method: 'POST',
      path: '/v1/{name}/deployments',
      tags: ['organizations'],
      description:
        'Deploys a revision of a shared flow. If another revision of the same shared flow is currently deployed, set the `override` parameter to `true` to have this revision replace the currently deployed revision. You cannot use a shared flow until it has been deployed to an environment. For a request path `organizations/{org}/environments/{env}/sharedflows/{sf}/revisions/{rev}/deployments`, two permissions are required: * `apigee.deployments.create` on the resource `organizations/{org}/environments/{env}` * `apigee.sharedflowrevisions.deploy` on the resource `organizations/{org}/sharedflows/{sf}/revisions/{rev}`',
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
        override: z.stringbool().exactOptional(),
        serviceAccount: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeploymentSchema),
  deleteV1NameDeployments: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}/deployments',
      tags: ['organizations'],
      description:
        'Undeploys a shared flow revision from an environment. For a request path `organizations/{org}/environments/{env}/sharedflows/{sf}/revisions/{rev}/deployments`, two permissions are required: * `apigee.deployments.delete` on the resource `organizations/{org}/environments/{env}` * `apigee.sharedflowrevisions.undeploy` on the resource `organizations/{org}/sharedflows/{sf}/revisions/{rev}`',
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
        sequencedRollout: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1NameDeploymentsGenerateDeployChangeReport: oc
    .route({
      method: 'POST',
      path: '/v1/{name}/deployments:generateDeployChangeReport',
      tags: ['organizations'],
      description:
        'Generates a report for a dry run analysis of a DeployApiProxy request without committing the deployment. In addition to the standard validations performed when adding deployments, additional analysis will be done to detect possible traffic routing changes that would result from this deployment being created. Any potential routing conflicts or unsafe changes will be reported in the response. This routing analysis is not performed for a non-dry-run DeployApiProxy request. For a request path `organizations/{org}/environments/{env}/apis/{api}/revisions/{rev}/deployments:generateDeployChangeReport`, two permissions are required: * `apigee.deployments.create` on the resource `organizations/{org}/environments/{env}` * `apigee.proxyrevisions.deploy` on the resource `organizations/{org}/apis/{api}/revisions/{rev}`',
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
        override: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeploymentChangeReportSchema),
  postV1NameDeploymentsGenerateUndeployChangeReport: oc
    .route({
      method: 'POST',
      path: '/v1/{name}/deployments:generateUndeployChangeReport',
      tags: ['organizations'],
      description:
        'Generates a report for a dry run analysis of an UndeployApiProxy request without committing the undeploy. In addition to the standard validations performed when removing deployments, additional analysis will be done to detect possible traffic routing changes that would result from this deployment being removed. Any potential routing conflicts or unsafe changes will be reported in the response. This routing analysis is not performed for a non-dry-run UndeployApiProxy request. For a request path `organizations/{org}/environments/{env}/apis/{api}/revisions/{rev}/deployments:generateUndeployChangeReport`, two permissions are required: * `apigee.deployments.delete` on the resource `organizations/{org}/environments/{env}` * `apigee.proxyrevisions.undeploy` on the resource `organizations/{org}/apis/{api}/revisions/{rev}`',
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
    .output(GoogleCloudApigeeV1DeploymentChangeReportSchema),
  getV1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/operations',
      tags: ['organizations'],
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
    .output(GoogleLongrunningListOperationsResponseSchema),
  postV1NameActivate: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:activate',
      tags: ['organizations'],
      description:
        'Activates the NAT address. The Apigee instance can now use this for Internet egress traffic. **Note:** Not supported for Apigee hybrid.',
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
    .output(GoogleLongrunningOperationSchema),
  postV1NameAdjust: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:adjust',
      tags: ['organizations'],
      description:
        'Adjust the prepaid balance for the developer. This API will be used in scenarios where the developer has been under-charged or over-charged.',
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
        adjustment: GoogleTypeMoneySchema.exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperBalanceSchema),
  postV1NameCredit: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:credit',
      tags: ['organizations'],
      description: 'Credits the account balance for the developer.',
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
        transactionAmount: GoogleTypeMoneySchema.exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              'Each transaction_id uniquely identifies a credit balance request. If multiple requests are received with the same transaction_id, only one of them will be considered.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperBalanceSchema),
  postV1NameExpire: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:expire',
      tags: ['organizations'],
      description: 'Expires an API product subscription immediately.',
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
    .output(GoogleCloudApigeeV1DeveloperSubscriptionSchema),
  postV1NameGenerateDownloadUrl: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:generateDownloadUrl',
      tags: ['organizations'],
      description:
        'Generates a signed URL for downloading the original zip file used to create an Archive Deployment. The URL is only valid for a limited period and should be used within minutes after generation. Each call returns a new upload URL.',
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
    .output(GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema),
  getV1NameGetProjectMapping: oc
    .route({
      method: 'GET',
      path: '/v1/{name}:getProjectMapping',
      tags: ['organizations'],
      description: 'Gets the project ID and region for an Apigee organization.',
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
    .output(GoogleCloudApigeeV1OrganizationProjectMappingSchema),
  postV1NameGetSyncAuthorization: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:getSyncAuthorization',
      tags: ['organizations'],
      description:
        "Lists the service accounts with the permissions required to allow the Synchronizer to download environment data from the control plane. An ETag is returned in the response to `getSyncAuthorization`. Pass that ETag when calling [setSyncAuthorization](setSyncAuthorization) to ensure that you are updating the correct version. If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. For more information, see [Configure the Synchronizer](https://cloud.google.com/apigee/docs/hybrid/latest/synchronizer-access). **Note**: Available to Apigee hybrid only.",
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
    .output(GoogleCloudApigeeV1SyncAuthorizationSchema),
  getV1NameListRevisions: oc
    .route({
      method: 'GET',
      path: '/v1/{name}:listRevisions',
      tags: ['organizations'],
      description: 'ListSecurityProfileRevisions lists all the revisions of the security profile.',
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
    .output(GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema),
  postV1NameSetSyncAuthorization: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:setSyncAuthorization',
      tags: ['organizations'],
      description:
        "Sets the permissions required to allow the Synchronizer to download environment data from the control plane. You must call this API to enable proper functioning of hybrid. Pass the ETag when calling `setSyncAuthorization` to ensure that you are updating the correct version. To get an ETag, call [getSyncAuthorization](getSyncAuthorization). If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. For more information, see [Configure the Synchronizer](https://cloud.google.com/apigee/docs/hybrid/latest/synchronizer-access). **Note**: Available to Apigee hybrid only.",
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
        etag: z
          .string()
          .meta({
            description:
              "Entity tag (ETag) used for optimistic concurrency control as a way to help prevent simultaneous updates from overwriting each other. For example, when you call [getSyncAuthorization](organizations/getSyncAuthorization) an ETag is returned in the response. Pass that ETag when calling the [setSyncAuthorization](organizations/setSyncAuthorization) to ensure that you are updating the correct version. If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. **Note**: We strongly recommend that you use the ETag in the read-modify-write cycle to avoid race conditions.",
          })
          .exactOptional(),
        identities: z
          .array(z.string())
          .meta({
            description:
              'Required. Array of service accounts to grant access to control plane resources, each specified using the following format: `serviceAccount:` service-account-name. The service-account-name is formatted like an email address. For example: `my-synchronizer-manager-service_account@my_project_id.iam.gserviceaccount.com` You might specify multiple service accounts, for example, if you have multiple environments and wish to assign a unique service account to each one. The service accounts must have **Apigee Synchronizer Manager** role. See also [Create service accounts](https://cloud.google.com/apigee/docs/hybrid/latest/sa-about#create-the-service-accounts).',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1SyncAuthorizationSchema),
  postV1OrgenvSecurityStatsQueryTabularStats: oc
    .route({
      method: 'POST',
      path: '/v1/{orgenv}/securityStats:queryTabularStats',
      tags: ['organizations'],
      description: 'Retrieve security statistics as tabular rows.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        orgenv: z.string(),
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
        dimensions: z
          .array(z.string())
          .meta({ description: 'Required. List of dimension names to group the aggregations by.' })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
          })
          .exactOptional(),
        metrics: z
          .array(GoogleCloudApigeeV1MetricAggregationSchema)
          .meta({ description: 'Required. List of metrics and their aggregations.' })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({ description: 'Page size represents the number of rows.' })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({ description: 'Identifies a sequence of rows.' })
          .exactOptional(),
        timeRange: GoogleTypeIntervalSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1QueryTabularStatsResponseSchema),
  postV1OrgenvSecurityStatsQueryTimeSeriesStats: oc
    .route({
      method: 'POST',
      path: '/v1/{orgenv}/securityStats:queryTimeSeriesStats',
      tags: ['organizations'],
      description: 'Retrieve security statistics as a collection of time series.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        orgenv: z.string(),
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
        dimensions: z
          .array(z.string())
          .meta({
            description:
              'List of dimension names to group the aggregations by. If no dimensions are passed, a single trend line representing the requested metric aggregations grouped by environment is returned.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
          })
          .exactOptional(),
        metrics: z
          .array(GoogleCloudApigeeV1MetricAggregationSchema)
          .meta({ description: 'Required. List of metrics and their aggregations.' })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Page size represents the number of time series sequences, one per unique set of dimensions and their values.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description: 'Page token stands for a specific collection of time series sequences.',
          })
          .exactOptional(),
        timeRange: GoogleTypeIntervalSchema.exactOptional(),
        timestampOrder: z
          .enum(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'])
          .meta({
            description:
              'Order the sequences in increasing or decreasing order of timestamps. Default is descending order of timestamps (latest first).',
          })
          .exactOptional(),
        windowSize: z
          .enum(['WINDOW_SIZE_UNSPECIFIED', 'MINUTE', 'HOUR', 'DAY', 'MONTH'])
          .meta({ description: 'Time buckets to group the stats by.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema),
  postV1OrgSetAddons: oc
    .route({
      method: 'POST',
      path: '/v1/{org}:setAddons',
      tags: ['organizations'],
      description:
        'Configures the add-ons for the Apigee organization. The existing add-on configuration will be fully replaced.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        org: z.string(),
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
        addonsConfig: GoogleCloudApigeeV1AddonsConfigSchema.exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1Parent: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}',
      tags: ['organizations'],
      description:
        'Lists the Apigee organizations and associated Google Cloud projects that you have permission to access. See [Understanding organizations](https://cloud.google.com/apigee/docs/api-platform/fundamentals/organization-structure).',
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
      }),
    )
    .output(GoogleCloudApigeeV1ListOrganizationsResponseSchema),
  postV1ParentAliases: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/aliases',
      tags: ['organizations'],
      description:
        'Creates an alias from a key/certificate pair. The structure of the request is controlled by the `format` query parameter: - `keycertfile` - Separate PEM-encoded key and certificate files are uploaded. Set `Content-Type: multipart/form-data` and include the `keyFile`, `certFile`, and `password` (if keys are encrypted) fields in the request body. If uploading to a truststore, omit `keyFile`. - `pkcs12` - A PKCS12 file is uploaded. Set `Content-Type: multipart/form-data`, provide the file in the `file` field, and include the `password` field if the file is encrypted in the request body. - `selfsignedcert` - A new private key and certificate are generated. Set `Content-Type: application/json` and include CertificateGenerationSpec in the request body.',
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
        _password: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        format: z.string().exactOptional(),
        ignoreExpiryValidation: z.stringbool().exactOptional(),
        ignoreNewlineValidation: z.stringbool().exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'The HTTP Content-Type header value specifying the content type of the body.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The HTTP request/response body as raw binary.' })
          .exactOptional(),
        extensions: z
          .array(
            z.record(
              z.string(),
              z
                .any()
                .meta({
                  description: 'Properties of the object. Contains field @type with type URL.',
                }),
            ),
          )
          .meta({
            description:
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1AliasSchema),
  getV1ParentAnalyticsDatastores: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/analytics/datastores',
      tags: ['organizations'],
      description: 'List Datastores',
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
        targetType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListDatastoresResponseSchema),
  postV1ParentAnalyticsDatastores: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/analytics/datastores',
      tags: ['organizations'],
      description: 'Create a Datastore for an org',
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
        createTime: z
          .string()
          .meta({
            description:
              'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            readOnly: true,
          })
          .exactOptional(),
        datastoreConfig: GoogleCloudApigeeV1DatastoreConfigSchema.exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Required. Display name in UI' })
          .exactOptional(),
        lastUpdateTime: z
          .string()
          .meta({
            description:
              'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            readOnly: true,
          })
          .exactOptional(),
        org: z
          .string()
          .meta({
            description: 'Output only. Organization that the datastore belongs to',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .string()
          .meta({
            description:
              'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
            readOnly: true,
          })
          .exactOptional(),
        targetType: z
          .string()
          .meta({ description: 'Destination storage type. Supported types `gcs` or `bigquery`.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DatastoreSchema),
  postV1ParentAnalyticsDatastoresTest: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/analytics/datastores:test',
      tags: ['organizations'],
      description:
        'Test if Datastore configuration is correct. This includes checking if credentials provided by customer have required permissions in target destination storage',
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
        createTime: z
          .string()
          .meta({
            description:
              'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            readOnly: true,
          })
          .exactOptional(),
        datastoreConfig: GoogleCloudApigeeV1DatastoreConfigSchema.exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Required. Display name in UI' })
          .exactOptional(),
        lastUpdateTime: z
          .string()
          .meta({
            description:
              'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            readOnly: true,
          })
          .exactOptional(),
        org: z
          .string()
          .meta({
            description: 'Output only. Organization that the datastore belongs to',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .string()
          .meta({
            description:
              'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
            readOnly: true,
          })
          .exactOptional(),
        targetType: z
          .string()
          .meta({ description: 'Destination storage type. Supported types `gcs` or `bigquery`.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1TestDatastoreResponseSchema),
  getV1ParentAnalyticsExports: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/analytics/exports',
      tags: ['organizations'],
      description:
        'Lists the details and status of all analytics export jobs belonging to the parent organization and environment.',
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
      }),
    )
    .output(GoogleCloudApigeeV1ListExportsResponseSchema),
  postV1ParentAnalyticsExports: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/analytics/exports',
      tags: ['organizations'],
      description:
        'Submit a data export job to be processed in the background. If the request is successful, the API returns a 201 status, a URI that can be used to retrieve the status of the export job, and the `state` value of "enqueued".',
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
        csvDelimiter: z
          .string()
          .meta({
            description:
              'Optional. Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
          })
          .exactOptional(),
        datastoreName: z
          .string()
          .meta({ description: 'Required. Name of the preconfigured datastore.' })
          .exactOptional(),
        dateRange: GoogleCloudApigeeV1DateRangeSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the export job.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required. Display name of the export job.' })
          .exactOptional(),
        outputFormat: z
          .string()
          .meta({
            description:
              'Optional. Output format of the export. Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the `csvDelimiter` property.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ExportSchema),
  getV1ParentApicategories: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/apicategories',
      tags: ['organizations'],
      description: 'Lists the categories on the portal.',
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
      }),
    )
    .output(GoogleCloudApigeeV1ListApiCategoriesResponseSchema),
  postV1ParentApicategories: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/apicategories',
      tags: ['organizations'],
      description: 'Creates a new category on the portal.',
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
        id: z.string().meta({ description: 'ID of the category (a UUID).' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the category.' }).exactOptional(),
        siteId: z.string().meta({ description: 'Name of the portal.' }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Time the category was last modified in milliseconds since epoch.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiCategorySchema),
  getV1ParentApiproducts: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/apiproducts',
      tags: ['organizations'],
      description:
        'Lists all API product names for an organization. Filter the list by passing an `attributename` and `attibutevalue`. The maximum number of API products returned is 1000. You can paginate the list of API products returned using the `startKey` and `count` query parameters.',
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
        attributename: z.string().exactOptional(),
        attributevalue: z.string().exactOptional(),
        count: z.string().exactOptional(),
        expand: z.stringbool().exactOptional(),
        startKey: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListApiProductsResponseSchema),
  postV1ParentApiproducts: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/apiproducts',
      tags: ['organizations'],
      description:
        "Creates an API product in an organization. You create API products after you have proxied backend services using API proxies. An API product is a collection of API resources combined with quota settings and metadata that you can use to deliver customized and productized API bundles to your developer community. This metadata can include: - Scope - Environments - API proxies - Extensible profile API products enable you repackage APIs on the fly, without having to do any additional coding or configuration. Apigee recommends that you start with a simple API product including only required elements. You then provision credentials to apps to enable them to start testing your APIs. After you have authentication and authorization working against a simple API product, you can iterate to create finer-grained API products, defining different sets of API resources for each API product. **WARNING:** - If you don't specify an API proxy in the request body, *any* app associated with the product can make calls to *any* API in your entire organization. - If you don't specify an environment in the request body, the product allows access to all environments. For more information, see What is an API product?",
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
        apiResources: z
          .array(z.string())
          .meta({
            description:
              'Comma-separated list of API resources to be bundled in the API product. By default, the resource paths are mapped from the `proxy.pathsuffix` variable. The proxy path suffix is defined as the URI fragment following the ProxyEndpoint base path. For example, if the `apiResources` element is defined to be `/forecastrss` and the base path defined for the API proxy is `/weather`, then only requests to `/weather/forecastrss` are permitted by the API product. You can select a specific path, or you can select all subpaths with the following wildcard: - `/**`: Indicates that all sub-URIs are included. - `/*` : Indicates that only URIs one level down are included. By default, / supports the same resources as /** as well as the base path defined by the API proxy. For example, if the base path of the API proxy is `/v1/weatherapikey`, then the API product supports requests to `/v1/weatherapikey` and to any sub-URIs, such as `/v1/weatherapikey/forecastrss`, `/v1/weatherapikey/region/CA`, and so on. For more information, see Managing API products.',
          })
          .exactOptional(),
        approvalType: z
          .string()
          .meta({
            description:
              'Flag that specifies how API keys are approved to access the APIs defined by the API product. If set to `manual`, the consumer key is generated and returned in "pending" state. In this case, the API keys won\'t work until they have been explicitly approved. If set to `auto`, the consumer key is generated and returned in "approved" state and can be used immediately. **Note:** Typically, `auto` is used to provide access to free or trial API products that provide limited quota or capabilities.',
          })
          .exactOptional(),
        attributes: z
          .array(GoogleCloudApigeeV1AttributeSchema)
          .meta({
            description:
              'Array of attributes that may be used to extend the default API product profile with customer-specific metadata. You can specify a maximum of 18 attributes. Use this property to specify the access level of the API product as either `public`, `private`, or `internal`. Only products marked `public` are available to developers in the Apigee developer portal. For example, you can set a product to `internal` while it is in development and then change access to `public` when it is ready to release on the portal. API products marked as `private` do not appear on the portal, but can be accessed by external developers.',
          })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({
            description:
              'Response only. Creation time of this environment as milliseconds since epoch.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Description of the API product. Include key information about the API product that is not captured by other fields.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Name displayed in the UI or developer portal to developers registering for API access.',
          })
          .exactOptional(),
        environments: z
          .array(z.string())
          .meta({
            description:
              'Comma-separated list of environment names to which the API product is bound. Requests to environments that are not listed are rejected. By specifying one or more environments, you can bind the resources listed in the API product to a specific environment, preventing developers from accessing those resources through API proxies deployed in another environment. This setting is used, for example, to prevent resources associated with API proxies in `prod` from being accessed by API proxies deployed in `test`.',
          })
          .exactOptional(),
        graphqlOperationGroup: GoogleCloudApigeeV1GraphQLOperationGroupSchema.exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Response only. Modified time of this environment as milliseconds since epoch.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Internal name of the API product. Characters you can use in the name are restricted to: `A-Z0-9._\\-$ %`. **Note:** The internal name cannot be edited when updating the API product.',
          })
          .exactOptional(),
        operationGroup: GoogleCloudApigeeV1OperationGroupSchema.exactOptional(),
        proxies: z
          .array(z.string())
          .meta({
            description:
              'Comma-separated list of API proxy names to which this API product is bound. By specifying API proxies, you can associate resources in the API product with specific API proxies, preventing developers from accessing those resources through other API proxies. Apigee rejects requests to API proxies that are not listed. **Note:** The API proxy names must already exist in the specified environment as they will be validated upon creation.',
          })
          .exactOptional(),
        quota: z
          .string()
          .meta({
            description:
              'Number of request messages permitted per app by this API product for the specified `quotaInterval` and `quotaTimeUnit`. For example, a `quota` of 50, for a `quotaInterval` of 12 and a `quotaTimeUnit` of hours means 50 requests are allowed every 12 hours.',
          })
          .exactOptional(),
        quotaCounterScope: z
          .enum(['QUOTA_COUNTER_SCOPE_UNSPECIFIED', 'PROXY', 'OPERATION'])
          .meta({
            description:
              'Scope of the quota decides how the quota counter gets applied and evaluate for quota violation. If the Scope is set as PROXY, then all the operations defined for the APIproduct that are associated with the same proxy will share the same quota counter set at the APIproduct level, making it a global counter at a proxy level. If the Scope is set as OPERATION, then each operations get the counter set at the API product dedicated, making it a local counter. Note that, the QuotaCounterScope applies only when an operation does not have dedicated quota set for itself.',
          })
          .exactOptional(),
        quotaInterval: z
          .string()
          .meta({
            description: 'Time interval over which the number of request messages is calculated.',
          })
          .exactOptional(),
        quotaTimeUnit: z
          .string()
          .meta({
            description:
              'Time unit defined for the `quotaInterval`. Valid values include `minute`, `hour`, `day`, or `month`.',
          })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'Comma-separated list of OAuth scopes that are validated at runtime. Apigee validates that the scopes in any access token presented match the scopes defined in the OAuth policy associated with the API product.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiProductSchema),
  getV1ParentApis: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/apis',
      tags: ['organizations'],
      description:
        'Lists the names of all API proxies in an organization. The names returned correspond to the names defined in the configuration files for each API proxy.',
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
        includeMetaData: z.stringbool().exactOptional(),
        includeRevisions: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListApiProxiesResponseSchema),
  postV1ParentApis: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/apis',
      tags: ['organizations'],
      description:
        'Creates an API proxy. The API proxy created will not be accessible at runtime until it is deployed to an environment. Create a new API proxy by setting the `name` query parameter to the name of the API proxy. Import an API proxy configuration bundle stored in zip format on your local machine to your organization by doing the following: * Set the `name` query parameter to the name of the API proxy. * Set the `action` query parameter to `import`. * Set the `Content-Type` header to `multipart/form-data`. * Pass as a file the name of API proxy configuration bundle stored in zip format on your local machine using the `file` form field. **Note**: To validate the API proxy configuration bundle only without importing it, set the `action` query parameter to `validate`. When importing an API proxy configuration bundle, if the API proxy does not exist, it will be created. If the API proxy exists, then a new revision is created. Invalid API proxy configurations are rejected, and a list of validation errors is returned to the client.',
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
        action: z.string().exactOptional(),
        name: z.string().exactOptional(),
        validate: z.stringbool().exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'The HTTP Content-Type header value specifying the content type of the body.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The HTTP request/response body as raw binary.' })
          .exactOptional(),
        extensions: z
          .array(
            z.record(
              z.string(),
              z
                .any()
                .meta({
                  description: 'Properties of the object. Contains field @type with type URL.',
                }),
            ),
          )
          .meta({
            description:
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiProxyRevisionSchema),
  getV1ParentApps: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/apps',
      tags: ['organizations'],
      description:
        'Lists all apps created by a developer in an Apigee organization. Optionally, you can request an expanded view of the developer apps. A maximum of 100 developer apps are returned per API call. You can paginate the list of deveoper apps returned using the `startKey` and `count` query parameters.',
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
        count: z.string().exactOptional(),
        expand: z.stringbool().exactOptional(),
        shallowExpand: z.stringbool().exactOptional(),
        startKey: z.string().exactOptional(),
        includeCred: z.stringbool().exactOptional(),
        keyStatus: z.string().exactOptional(),
        rows: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListDeveloperAppsResponseSchema),
  postV1ParentApps: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/apps',
      tags: ['organizations'],
      description:
        "Creates an app associated with a developer. This API associates the developer app with the specified API product and auto-generates an API key for the app to use in calls to API proxies inside that API product. The `name` is the unique ID of the app that you can use in API calls. The `DisplayName` (set as an attribute) appears in the UI. If you don't set the `DisplayName` attribute, the `name` appears in the UI.",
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
        apiProducts: z
          .array(z.string())
          .meta({ description: 'List of API products associated with the developer app.' })
          .exactOptional(),
        appFamily: z.string().meta({ description: 'Developer app family.' }).exactOptional(),
        appId: z.string().meta({ description: 'ID of the developer app.' }).exactOptional(),
        attributes: z
          .array(GoogleCloudApigeeV1AttributeSchema)
          .meta({ description: 'List of attributes for the developer app.' })
          .exactOptional(),
        callbackUrl: z
          .string()
          .meta({
            description:
              'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to developer apps.',
          })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({
            description:
              'Output only. Time the developer app was created in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        credentials: z
          .array(GoogleCloudApigeeV1CredentialSchema)
          .meta({
            description:
              'Output only. Set of credentials for the developer app consisting of the consumer key/secret pairs associated with the API products.',
            readOnly: true,
          })
          .exactOptional(),
        developerId: z.string().meta({ description: 'ID of the developer.' }).exactOptional(),
        keyExpiresIn: z
          .string()
          .meta({
            description:
              "Expiration time, in milliseconds, for the consumer key that is generated for the developer app. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
          })
          .exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. Time the developer app was modified in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the developer app.' }).exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'Scopes to apply to the developer app. The specified scopes must already exist for the API product that you associate with the developer app.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description: 'Status of the credential. Valid values include `approved` or `revoked`.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperAppSchema),
  getV1ParentArchiveDeployments: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/archiveDeployments',
      tags: ['organizations'],
      description: 'Lists the ArchiveDeployments in the specified Environment.',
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
    .output(GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema),
  postV1ParentArchiveDeployments: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/archiveDeployments',
      tags: ['organizations'],
      description: 'Creates a new ArchiveDeployment.',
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
        createdAt: z
          .string()
          .meta({
            description:
              'Output only. The time at which the Archive Deployment was created in milliseconds since the epoch.',
            readOnly: true,
          })
          .exactOptional(),
        gcsUri: z
          .string()
          .meta({
            description:
              'Input only. The Google Cloud Storage signed URL returned from GenerateUploadUrl and used to upload the Archive zip file.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User-supplied key-value pairs used to organize ArchiveDeployments. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the Archive Deployment in the following format: `organizations/{org}/environments/{env}/archiveDeployments/{id}`.',
          })
          .exactOptional(),
        operation: z
          .string()
          .meta({
            description:
              'Output only. A reference to the LRO that created this Archive Deployment in the following format: `organizations/{org}/operations/{id}`',
            readOnly: true,
          })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({
            description:
              'Output only. The time at which the Archive Deployment was updated in milliseconds since the epoch.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1ParentArchiveDeploymentsGenerateUploadUrl: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/archiveDeployments:generateUploadUrl',
      tags: ['organizations'],
      description:
        'Generates a signed URL for uploading an Archive zip file to Google Cloud Storage. Once the upload is complete, the signed URL should be passed to CreateArchiveDeployment. When uploading to the generated signed URL, please follow these restrictions: * Source file type should be a zip file. * Source file size should not exceed 1GB limit. * No credentials should be attached - the signed URLs provide access to the target bucket using internal service identity; if credentials were attached, the identity from the credentials would be used, but that identity does not have permissions to upload files to the URL. When making a HTTP PUT request, these two headers need to be specified: * `content-type: application/zip` * `x-goog-content-length-range: 0,1073741824` And this header SHOULD NOT be specified: * `Authorization: Bearer YOUR_TOKEN`',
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
      }),
    )
    .output(GoogleCloudApigeeV1GenerateUploadUrlResponseSchema),
  getV1ParentAttachments: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/attachments',
      tags: ['organizations'],
      description:
        'Lists all attachments to an instance. **Note:** Not supported for Apigee hybrid.',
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
    .output(GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema),
  postV1ParentAttachments: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/attachments',
      tags: ['organizations'],
      description:
        'Creates a new attachment of an environment to an instance. **Note:** Not supported for Apigee hybrid.',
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
        createdAt: z
          .string()
          .meta({
            description:
              'Output only. Time the attachment was created in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        environment: z
          .string()
          .meta({ description: 'ID of the attached environment.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. ID of the attachment.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentAttributes: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/attributes',
      tags: ['organizations'],
      description: 'Returns a list of all developer attributes.',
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
      }),
    )
    .output(GoogleCloudApigeeV1AttributesSchema),
  postV1ParentAttributes: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/attributes',
      tags: ['organizations'],
      description:
        "Updates developer attributes. This API replaces the existing attributes with those specified in the request. Add new attributes, and include or exclude any existing attributes that you want to retain or remove, respectively. The custom attribute limit is 18. **Note**: OAuth access tokens and Key Management Service (KMS) entities (apps, developers, and API products) are cached for 180 seconds (default). Any custom attributes associated with these entities are cached for at least 180 seconds after the entity is accessed at runtime. Therefore, an `ExpiresIn` element on the OAuthV2 policy won't be able to expire an access token in less than 180 seconds.",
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
        attribute: z
          .array(GoogleCloudApigeeV1AttributeSchema)
          .meta({ description: 'List of attributes.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1AttributesSchema),
  postV1ParentCanaryevaluations: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/canaryevaluations',
      tags: ['organizations'],
      description: 'Creates a new canary evaluation for an organization.',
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
        control: z
          .string()
          .meta({ description: 'Required. The stable version that is serving requests.' })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Create time of the canary evaluation.',
            readOnly: true,
          })
          .exactOptional(),
        endTime: z
          .string()
          .meta({ description: "Required. End time for the evaluation's analysis." })
          .exactOptional(),
        metricLabels: GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. Name of the canary evalution.', readOnly: true })
          .exactOptional(),
        startTime: z
          .string()
          .meta({ description: "Required. Start time for the canary evaluation's analysis." })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED'])
          .meta({
            description: 'Output only. The current state of the canary evaluation.',
            readOnly: true,
          })
          .exactOptional(),
        treatment: z
          .string()
          .meta({ description: 'Required. The newer version that is serving requests.' })
          .exactOptional(),
        verdict: z
          .enum(['VERDICT_UNSPECIFIED', 'NONE', 'FAIL', 'PASS'])
          .meta({
            description:
              'Output only. The resulting verdict of the canary evaluations: NONE, PASS, or FAIL.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentDatacollectors: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/datacollectors',
      tags: ['organizations'],
      description: 'Lists all data collectors.',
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
    .output(GoogleCloudApigeeV1ListDataCollectorsResponseSchema),
  postV1ParentDatacollectors: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/datacollectors',
      tags: ['organizations'],
      description: 'Creates a new data collector.',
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
        dataCollectorId: z.string().exactOptional(),
        createdAt: z
          .string()
          .meta({
            description:
              'Output only. The time at which the data collector was created in milliseconds since the epoch.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the data collector.' })
          .exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'ID of the data collector. Must begin with `dc_`.' })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'STRING', 'BOOLEAN', 'DATETIME'])
          .meta({ description: 'Immutable. The type of data this data collector will collect.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DataCollectorSchema),
  getV1ParentDebugsessions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/debugsessions',
      tags: ['organizations'],
      description:
        'Lists debug sessions that are currently active in the given API Proxy revision.',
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
    .output(GoogleCloudApigeeV1ListDebugSessionsResponseSchema),
  postV1ParentDebugsessions: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/debugsessions',
      tags: ['organizations'],
      description: 'Creates a debug session for a deployed API Proxy revision.',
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
        timeout: z.string().exactOptional(),
        count: z
          .int32()
          .meta({
            description:
              'Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The first transaction creation timestamp, recorded by UAP.',
            readOnly: true,
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A unique ID for this DebugSession.' })
          .exactOptional(),
        tracesize: z
          .int32()
          .meta({
            description:
              'Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.',
          })
          .exactOptional(),
        validity: z
          .int32()
          .meta({
            description:
              "Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.",
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DebugSessionSchema),
  getV1ParentDeployments: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/deployments',
      tags: ['organizations'],
      description: 'Lists all deployments of a shared flow revision.',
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
        sharedFlows: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListDeploymentsResponseSchema),
  getV1ParentDevelopers: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/developers',
      tags: ['organizations'],
      description:
        'Lists all developers in an organization by email address. By default, the response does not include company developers. Set the `includeCompany` query parameter to `true` to include company developers. **Note**: A maximum of 1000 developers are returned in the response. You paginate the list of developers returned using the `startKey` and `count` query parameters.',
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
        app: z.string().exactOptional(),
        count: z.string().exactOptional(),
        expand: z.stringbool().exactOptional(),
        ids: z.string().exactOptional(),
        includeCompany: z.stringbool().exactOptional(),
        startKey: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListOfDevelopersResponseSchema),
  postV1ParentDevelopers: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/developers',
      tags: ['organizations'],
      description:
        'Creates a developer. Once created, the developer can register an app and obtain an API key. At creation time, a developer is set as `active`. To change the developer status, use the SetDeveloperStatus API.',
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
        accessType: z.string().meta({ description: 'Access type.' }).exactOptional(),
        appFamily: z.string().meta({ description: 'Developer app family.' }).exactOptional(),
        apps: z
          .array(z.string())
          .meta({ description: 'List of apps associated with the developer.' })
          .exactOptional(),
        attributes: z
          .array(GoogleCloudApigeeV1AttributeSchema)
          .meta({
            description:
              'Optional. Developer attributes (name/value pairs). The custom attribute limit is 18.',
          })
          .exactOptional(),
        companies: z
          .array(z.string())
          .meta({ description: 'List of companies associated with the developer.' })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({
            description:
              'Output only. Time at which the developer was created in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        developerId: z
          .string()
          .meta({
            description:
              'ID of the developer. **Note**: IDs are generated internally by Apigee and are not guaranteed to stay the same over time.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Required. Email address of the developer. This value is used to uniquely identify the developer in Apigee hybrid. Note that the email address has to be in lowercase only.',
          })
          .exactOptional(),
        firstName: z
          .string()
          .meta({ description: 'Required. First name of the developer.' })
          .exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. Time at which the developer was last modified in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        lastName: z
          .string()
          .meta({ description: 'Required. Last name of the developer.' })
          .exactOptional(),
        organizationName: z
          .string()
          .meta({
            description:
              'Output only. Name of the Apigee organization in which the developer resides.',
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Output only. Status of the developer. Valid values are `active` and `inactive`.',
            readOnly: true,
          })
          .exactOptional(),
        userName: z
          .string()
          .meta({ description: 'Required. User name of the developer. Not used by Apigee hybrid.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperSchema),
  getV1ParentEndpointAttachments: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/endpointAttachments',
      tags: ['organizations'],
      description: 'Lists the endpoint attachments in an organization.',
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
    .output(GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema),
  postV1ParentEndpointAttachments: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/endpointAttachments',
      tags: ['organizations'],
      description: 'Creates an endpoint attachment. **Note:** Not supported for Apigee hybrid.',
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
        endpointAttachmentId: z.string().exactOptional(),
        connectionState: z
          .enum([
            'CONNECTION_STATE_UNSPECIFIED',
            'UNAVAILABLE',
            'PENDING',
            'ACCEPTED',
            'REJECTED',
            'CLOSED',
            'FROZEN',
            'NEEDS_ATTENTION',
          ])
          .meta({
            description:
              'Output only. State of the endpoint attachment connection to the service attachment.',
            readOnly: true,
          })
          .exactOptional(),
        host: z
          .string()
          .meta({
            description:
              'Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.',
            readOnly: true,
          })
          .exactOptional(),
        location: z
          .string()
          .meta({ description: 'Required. Location of the endpoint attachment.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the endpoint attachment. Use the following structure in your request: `organizations/{org}/endpointAttachments/{endpoint_attachment}`',
          })
          .exactOptional(),
        serviceAttachment: z
          .string()
          .meta({ description: 'Format: projects/*/regions/*/serviceAttachments/*' })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])
          .meta({
            description:
              'Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentEntries: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/entries',
      tags: ['organizations'],
      description:
        'Lists key value entries for key values maps scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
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
    .output(GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema),
  postV1ParentEntries: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/entries',
      tags: ['organizations'],
      description:
        'Creates key value entries in a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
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
        name: z
          .string()
          .meta({
            description:
              'Resource URI that can be used to identify the scope of the key value map entries.',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'Required. Data or payload that is being retrieved and associated with the unique key.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1KeyValueEntrySchema),
  getV1ParentEnvgroups: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/envgroups',
      tags: ['organizations'],
      description: 'Lists all environment groups.',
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
    .output(GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema),
  postV1ParentEnvgroups: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/envgroups',
      tags: ['organizations'],
      description: 'Creates a new environment group.',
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
        name: z.string().exactOptional(),
        createdAt: z
          .string()
          .meta({
            description:
              'Output only. The time at which the environment group was created as milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        hostnames: z
          .array(z.string())
          .meta({ description: 'Required. Host names for this environment group.' })
          .exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. The time at which the environment group was last updated as milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])
          .meta({
            description:
              'Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1ParentEnvironments: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/environments',
      tags: ['organizations'],
      description:
        'CreateSecurityProfileEnvironmentAssociation creates profile environment association i.e. attaches environment to security profile.',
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
        name: z.string().exactOptional(),
        attachTime: z
          .string()
          .meta({
            description:
              'Output only. The time when environment was attached to the security profile.',
            readOnly: true,
          })
          .exactOptional(),
        securityProfileRevisionId: z
          .string()
          .meta({ description: 'Revision ID of the security profile.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema),
  getV1ParentHostQueries: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/hostQueries',
      tags: ['organizations'],
      description: 'Return a list of Asynchronous Queries at host level.',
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
        dataset: z.string().exactOptional(),
        envgroupHostname: z.string().exactOptional(),
        from: z.string().exactOptional(),
        inclQueriesWithoutReport: z.string().exactOptional(),
        status: z.string().exactOptional(),
        submittedBy: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListAsyncQueriesResponseSchema),
  postV1ParentHostQueries: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/hostQueries',
      tags: ['organizations'],
      description:
        'Submit a query at host level to be processed in the background. If the submission of the query succeeds, the API returns a 201 status and an ID that refer to the query. In addition to the HTTP status 201, the `state` of "enqueued" means that the request succeeded.',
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
        csvDelimiter: z
          .string()
          .meta({
            description:
              'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
          })
          .exactOptional(),
        dimensions: z
          .array(z.string())
          .meta({
            description:
              'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
          })
          .exactOptional(),
        envgroupHostname: z
          .string()
          .meta({
            description:
              'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
          })
          .exactOptional(),
        groupByTimeUnit: z
          .string()
          .meta({
            description:
              'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ description: 'Maximum number of rows that can be returned in the result.' })
          .exactOptional(),
        metrics: z
          .array(GoogleCloudApigeeV1QueryMetricSchema)
          .meta({ description: 'A list of Metrics.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Asynchronous Query Name.' }).exactOptional(),
        outputFormat: z
          .string()
          .meta({
            description:
              'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
          })
          .exactOptional(),
        reportDefinitionId: z
          .string()
          .meta({ description: 'Asynchronous Report ID.' })
          .exactOptional(),
        timeRange: z
          .any()
          .meta({
            description:
              'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1AsyncQuerySchema),
  getV1ParentHostSecurityReports: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/hostSecurityReports',
      tags: ['organizations'],
      description: 'Return a list of Security Reports at host level.',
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
        dataset: z.string().exactOptional(),
        envgroupHostname: z.string().exactOptional(),
        from: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        status: z.string().exactOptional(),
        submittedBy: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityReportsResponseSchema),
  postV1ParentHostSecurityReports: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/hostSecurityReports',
      tags: ['organizations'],
      description:
        'Submit a query at host level to be processed in the background. If the submission of the query succeeds, the API returns a 201 status and an ID that refer to the query. In addition to the HTTP status 201, the `state` of "enqueued" means that the request succeeded.',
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
        csvDelimiter: z
          .string()
          .meta({
            description:
              'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
          })
          .exactOptional(),
        dimensions: z
          .array(z.string())
          .meta({
            description:
              'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Security Report display name which users can specify.' })
          .exactOptional(),
        envgroupHostname: z
          .string()
          .meta({
            description:
              'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
          })
          .exactOptional(),
        groupByTimeUnit: z
          .string()
          .meta({
            description:
              'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ description: 'Maximum number of rows that can be returned in the result.' })
          .exactOptional(),
        metrics: z
          .array(GoogleCloudApigeeV1SecurityReportQueryMetricSchema)
          .meta({ description: 'A list of Metrics.' })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({
            description:
              'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
          })
          .exactOptional(),
        reportDefinitionId: z
          .string()
          .meta({ description: 'Report Definition ID.' })
          .exactOptional(),
        timeRange: z
          .any()
          .meta({
            description:
              'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1SecurityReportSchema),
  getV1ParentInstances: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/instances',
      tags: ['organizations'],
      description:
        'Lists all Apigee runtime instances for the organization. **Note:** Not supported for Apigee hybrid.',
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
    .output(GoogleCloudApigeeV1ListInstancesResponseSchema),
  postV1ParentInstances: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/instances',
      tags: ['organizations'],
      description:
        'Creates an Apigee runtime instance. The instance is accessible from the authorized network configured on the organization. **Note:** Not supported for Apigee hybrid.',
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
        consumerAcceptList: z
          .array(z.string())
          .meta({
            description:
              'Optional. Customer accept list represents the list of projects (id/number) on customer side that can privately connect to the service attachment. It is an optional field which the customers can provide during the instance creation. By default, the customer project associated with the Apigee organization will be included to the list.',
          })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({
            description: 'Output only. Time the instance was created in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Description of the instance.' })
          .exactOptional(),
        diskEncryptionKeyName: z
          .string()
          .meta({
            description:
              'Customer Managed Encryption Key (CMEK) used for disk and volume encryption. Required for Apigee paid subscriptions only. Use the following format: `projects/([^/]+)/locations/([^/]+)/keyRings/([^/]+)/cryptoKeys/([^/]+)`',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Optional. Display name for the instance.' })
          .exactOptional(),
        host: z
          .string()
          .meta({
            description:
              'Output only. Internal hostname or IP address of the Apigee endpoint used by clients to connect to the service.',
            readOnly: true,
          })
          .exactOptional(),
        ipRange: z
          .string()
          .meta({
            description:
              'Optional. Comma-separated list of CIDR blocks of length 22 and/or 28 used to create the Apigee instance. Providing CIDR ranges is optional. You can provide just /22 or /28 or both (or neither). Ranges you provide should be freely available as part of a larger named range you have allocated to the Service Networking peering. If this parameter is not provided, Apigee automatically requests an available /22 and /28 CIDR block from Service Networking. Use the /22 CIDR block for configuring your firewall needs to allow traffic from Apigee. Input formats: `a.b.c.d/22` or `e.f.g.h/28` or `a.b.c.d/22,e.f.g.h/28`',
          })
          .exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. Time the instance was last modified in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        location: z
          .string()
          .meta({ description: 'Required. Compute Engine location where the instance resides.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Resource ID of the instance. Values must match the regular expression `^a-z{0,30}[a-z\\d]$`.',
          })
          .exactOptional(),
        peeringCidrRange: z
          .enum([
            'CIDR_RANGE_UNSPECIFIED',
            'SLASH_16',
            'SLASH_17',
            'SLASH_18',
            'SLASH_19',
            'SLASH_20',
            'SLASH_22',
            'SLASH_23',
          ])
          .meta({
            description:
              'Optional. Size of the CIDR block range that will be reserved by the instance. PAID organizations support `SLASH_16` to `SLASH_20` and defaults to `SLASH_16`. Evaluation organizations support only `SLASH_23`.',
          })
          .exactOptional(),
        port: z
          .string()
          .meta({
            description: 'Output only. Port number of the exposed Apigee endpoint.',
            readOnly: true,
          })
          .exactOptional(),
        runtimeVersion: z
          .string()
          .meta({
            description:
              'Output only. Version of the runtime system running in the instance. The runtime system is the set of components that serve the API Proxy traffic in your Environments.',
            readOnly: true,
          })
          .exactOptional(),
        serviceAttachment: z
          .string()
          .meta({
            description:
              'Output only. Resource name of the service attachment created for the instance in the format: `projects/*/regions/*/serviceAttachments/*` Apigee customers can privately forward traffic to this service attachment using the PSC endpoints.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])
          .meta({
            description:
              'Output only. State of the instance. Values other than `ACTIVE` means the resource is not ready to use.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1ParentKeys: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/keys',
      tags: ['organizations'],
      description:
        'Creates a custom consumer key and secret for a developer app. This is particularly useful if you want to migrate existing consumer keys and secrets to Apigee from another system. Consumer keys and secrets can contain letters, numbers, underscores, and hyphens. No other special characters are allowed. To avoid service disruptions, a consumer key and secret should not exceed 2 KBs each. **Note**: When creating the consumer key and secret, an association to API products will not be made. Therefore, you should not specify the associated API products in your request. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created. If a consumer key and secret already exist, you can keep them or delete them using the DeleteDeveloperAppKey API.',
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
        apiProducts: z
          .array(z.any())
          .meta({
            description:
              'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
          })
          .exactOptional(),
        attributes: z
          .array(GoogleCloudApigeeV1AttributeSchema)
          .meta({ description: 'List of attributes associated with the credential.' })
          .exactOptional(),
        consumerKey: z.string().meta({ description: 'Consumer key.' }).exactOptional(),
        consumerSecret: z.string().meta({ description: 'Secret key.' }).exactOptional(),
        expiresAt: z
          .string()
          .meta({ description: 'Time the developer app expires in milliseconds since epoch.' })
          .exactOptional(),
        expiresInSeconds: z
          .string()
          .meta({
            description:
              "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
          })
          .exactOptional(),
        issuedAt: z
          .string()
          .meta({ description: 'Time the developer app was created in milliseconds since epoch.' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description: 'Status of the credential. Valid values include `approved` or `revoked`.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperAppKeySchema),
  postV1ParentKeysCreate: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/keys/create',
      tags: ['organizations'],
      description:
        'Creates a custom consumer key and secret for a developer app. This is particularly useful if you want to migrate existing consumer keys and secrets to Apigee from another system. Consumer keys and secrets can contain letters, numbers, underscores, and hyphens. No other special characters are allowed. To avoid service disruptions, a consumer key and secret should not exceed 2 KBs each. **Note**: When creating the consumer key and secret, an association to API products will not be made. Therefore, you should not specify the associated API products in your request. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created. If a consumer key and secret already exist, you can keep them or delete them using the DeleteDeveloperAppKey API.',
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
        apiProducts: z
          .array(z.any())
          .meta({
            description:
              'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
          })
          .exactOptional(),
        attributes: z
          .array(GoogleCloudApigeeV1AttributeSchema)
          .meta({ description: 'List of attributes associated with the credential.' })
          .exactOptional(),
        consumerKey: z.string().meta({ description: 'Consumer key.' }).exactOptional(),
        consumerSecret: z.string().meta({ description: 'Secret key.' }).exactOptional(),
        expiresAt: z
          .string()
          .meta({ description: 'Time the developer app expires in milliseconds since epoch.' })
          .exactOptional(),
        expiresInSeconds: z
          .string()
          .meta({
            description:
              "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
          })
          .exactOptional(),
        issuedAt: z
          .string()
          .meta({ description: 'Time the developer app was created in milliseconds since epoch.' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description: 'Status of the credential. Valid values include `approved` or `revoked`.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperAppKeySchema),
  postV1ParentKeystores: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/keystores',
      tags: ['organizations'],
      description:
        "Creates a keystore or truststore. - Keystore: Contains certificates and their associated keys. - Truststore: Contains trusted certificates used to validate a server's certificate. These certificates are typically self-signed certificates or certificates that are not signed by a trusted CA.",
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
        name: z.string().exactOptional(),
        aliases: z
          .array(z.string())
          .meta({ description: 'Output only. Aliases in this keystore.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1KeystoreSchema),
  postV1ParentKeyvaluemaps: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/keyvaluemaps',
      tags: ['organizations'],
      description: 'Creates a key value map in an organization.',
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
        encrypted: z
          .boolean()
          .meta({
            description:
              'Required. Flag that specifies whether entry values will be encrypted. This field is retained for backward compatibility and the value of encrypted will always be `true`. Apigee X and hybrid do not support unencrypted key value maps.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required. ID of the key value map.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1KeyValueMapSchema),
  getV1ParentNatAddresses: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/natAddresses',
      tags: ['organizations'],
      description:
        'Lists the NAT addresses for an Apigee instance. **Note:** Not supported for Apigee hybrid.',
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
    .output(GoogleCloudApigeeV1ListNatAddressesResponseSchema),
  postV1ParentNatAddresses: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/natAddresses',
      tags: ['organizations'],
      description:
        'Creates a NAT address. The address is created in the RESERVED state and a static external IP address will be provisioned. At this time, the instance will not use this IP address for Internet egress traffic. The address can be activated for use once any required firewall IP whitelisting has been completed. **Note:** Not supported for Apigee hybrid.',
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
        ipAddress: z
          .string()
          .meta({ description: 'Output only. The static IPV4 address.', readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required. Resource ID of the NAT address.' })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'RESERVED', 'ACTIVE', 'DELETING'])
          .meta({ description: 'Output only. State of the nat address.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentOverrides: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/overrides',
      tags: ['organizations'],
      description: 'Lists all of the distributed trace configuration overrides in an environment.',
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
    .output(GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema),
  postV1ParentOverrides: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/overrides',
      tags: ['organizations'],
      description:
        'Creates a trace configuration override. The response contains a system-generated UUID, that can be used to view, update, or delete the configuration override. Use the List API to view the existing trace configuration overrides.',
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
        apiProxy: z
          .string()
          .meta({
            description: 'ID of the API proxy that will have its trace configuration overridden.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'ID of the trace configuration override specified as a system-generated UUID.',
          })
          .exactOptional(),
        samplingConfig: GoogleCloudApigeeV1TraceSamplingConfigSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1TraceConfigOverrideSchema),
  getV1ParentQueries: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/queries',
      tags: ['organizations'],
      description: 'Return a list of Asynchronous Queries',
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
        dataset: z.string().exactOptional(),
        from: z.string().exactOptional(),
        inclQueriesWithoutReport: z.string().exactOptional(),
        status: z.string().exactOptional(),
        submittedBy: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListAsyncQueriesResponseSchema),
  postV1ParentQueries: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/queries',
      tags: ['organizations'],
      description:
        'Submit a query to be processed in the background. If the submission of the query succeeds, the API returns a 201 status and an ID that refer to the query. In addition to the HTTP status 201, the `state` of "enqueued" means that the request succeeded.',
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
        csvDelimiter: z
          .string()
          .meta({
            description:
              'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
          })
          .exactOptional(),
        dimensions: z
          .array(z.string())
          .meta({
            description:
              'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
          })
          .exactOptional(),
        envgroupHostname: z
          .string()
          .meta({
            description:
              'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
          })
          .exactOptional(),
        groupByTimeUnit: z
          .string()
          .meta({
            description:
              'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ description: 'Maximum number of rows that can be returned in the result.' })
          .exactOptional(),
        metrics: z
          .array(GoogleCloudApigeeV1QueryMetricSchema)
          .meta({ description: 'A list of Metrics.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Asynchronous Query Name.' }).exactOptional(),
        outputFormat: z
          .string()
          .meta({
            description:
              'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
          })
          .exactOptional(),
        reportDefinitionId: z
          .string()
          .meta({ description: 'Asynchronous Report ID.' })
          .exactOptional(),
        timeRange: z
          .any()
          .meta({
            description:
              'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1AsyncQuerySchema),
  getV1ParentRateplans: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/rateplans',
      tags: ['organizations'],
      description: 'Lists all the rate plans for an API product.',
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
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.stringbool().exactOptional(),
        orderBy: z.string().exactOptional(),
        startKey: z.string().exactOptional(),
        state: z.enum(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED']).exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListRatePlansResponseSchema),
  postV1ParentRateplans: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/rateplans',
      tags: ['organizations'],
      description:
        "Create a rate plan that is associated with an API product in an organization. Using rate plans, API product owners can monetize their API products by configuring one or more of the following: - Billing frequency - Initial setup fees for using an API product - Payment funding model (postpaid only) - Fixed recurring or consumption-based charges for using an API product - Revenue sharing with developer partners An API product can have multiple rate plans associated with it but *only one* rate plan can be active at any point of time. **Note: From the developer's perspective, they purchase API products not rate plans.",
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
        apiproduct: z
          .string()
          .meta({ description: 'Name of the API product that the rate plan is associated with.' })
          .exactOptional(),
        billingPeriod: z
          .enum(['BILLING_PERIOD_UNSPECIFIED', 'WEEKLY', 'MONTHLY'])
          .meta({ description: 'Frequency at which the customer will be billed.' })
          .exactOptional(),
        consumptionPricingRates: z
          .array(GoogleCloudApigeeV1RateRangeSchema)
          .meta({
            description:
              'API call volume ranges and the fees charged when the total number of API calls is within a given range. The method used to calculate the final fee depends on the selected pricing model. For example, if the pricing model is `STAIRSTEP` and the ranges are defined as follows: ``` { "start": 1, "end": 100, "fee": 75 }, { "start": 101, "end": 200, "fee": 100 }, } ``` Then the following fees would be charged based on the total number of API calls (assuming the currency selected is `USD`): * 1 call costs $75 * 50 calls cost $75 * 150 calls cost $100 The number of API calls cannot exceed 200.',
          })
          .exactOptional(),
        consumptionPricingType: z
          .enum([
            'CONSUMPTION_PRICING_TYPE_UNSPECIFIED',
            'FIXED_PER_UNIT',
            'BANDED',
            'TIERED',
            'STAIRSTEP',
          ])
          .meta({ description: 'Pricing model used for consumption-based charges.' })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({
            description:
              'Output only. Time that the rate plan was created in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              'Currency to be used for billing. Consists of a three-letter code as defined by the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) standard.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the rate plan.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Display name of the rate plan.' })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description:
              'Time when the rate plan will expire in milliseconds since epoch. Set to 0 or `null` to indicate that the rate plan should never expire.',
          })
          .exactOptional(),
        fixedFeeFrequency: z
          .int32()
          .meta({ description: 'Frequency at which the fixed fee is charged.' })
          .exactOptional(),
        fixedRecurringFee: GoogleTypeMoneySchema.exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. Time the rate plan was last modified in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. Name of the rate plan.', readOnly: true })
          .exactOptional(),
        paymentFundingModel: z
          .enum(['PAYMENT_FUNDING_MODEL_UNSPECIFIED', 'PREPAID', 'POSTPAID'])
          .meta({
            description:
              'DEPRECATED: This field is no longer supported and will eventually be removed when Apigee Hybrid 1.5/1.6 is no longer supported. Instead, use the `billingType` field inside `DeveloperMonetizationConfig` resource. Flag that specifies the billing account type, prepaid or postpaid.',
          })
          .exactOptional(),
        revenueShareRates: z
          .array(GoogleCloudApigeeV1RevenueShareRangeSchema)
          .meta({ description: 'Details of the revenue sharing model.' })
          .exactOptional(),
        revenueShareType: z
          .enum(['REVENUE_SHARE_TYPE_UNSPECIFIED', 'FIXED', 'VOLUME_BANDED'])
          .meta({
            description: 'Method used to calculate the revenue that is shared with developers.',
          })
          .exactOptional(),
        setupFee: GoogleTypeMoneySchema.exactOptional(),
        startTime: z
          .string()
          .meta({
            description: 'Time when the rate plan becomes active in milliseconds since epoch.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED'])
          .meta({ description: 'Current state of the rate plan (draft or published).' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1RatePlanSchema),
  postV1ParentReferences: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/references',
      tags: ['organizations'],
      description: 'Creates a Reference in the specified environment.',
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
        description: z
          .string()
          .meta({ description: 'Optional. A human-readable description of this reference.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. The resource id of this reference. Values must match the regular expression [\\w\\s\\-.]+.',
          })
          .exactOptional(),
        refers: z
          .string()
          .meta({
            description:
              'Required. The id of the resource to which this reference refers. Must be the id of a resource that exists in the parent environment and is of the given resource_type.',
          })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({
            description:
              "The type of resource referred to by this reference. Valid values are 'KeyStore' or 'TrustStore'.",
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ReferenceSchema),
  getV1ParentReports: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/reports',
      tags: ['organizations'],
      description: 'Return a list of Custom Reports',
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
        expand: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListCustomReportsResponseSchema),
  postV1ParentReports: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/reports',
      tags: ['organizations'],
      description:
        'Creates a Custom Report for an Organization. A Custom Report provides Apigee Customers to create custom dashboards in addition to the standard dashboards which are provided. The Custom Report in its simplest form contains specifications about metrics, dimensions and filters. It is important to note that the custom report by itself does not provide an executable entity. The Edge UI converts the custom report definition into an analytics query and displays the result in a chart.',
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
        chartType: z
          .string()
          .meta({ description: 'This field contains the chart type for the report' })
          .exactOptional(),
        comments: z
          .array(z.string())
          .meta({
            description:
              'Legacy field: not used. This field contains a list of comments associated with custom report',
          })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({
            description: 'Output only. Unix time when the app was created json key: createdAt',
            readOnly: true,
          })
          .exactOptional(),
        dimensions: z
          .array(z.string())
          .meta({ description: 'This contains the list of dimensions for the report' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'This is the display name for the report' })
          .exactOptional(),
        environment: z
          .string()
          .meta({ description: 'Output only. Environment name', readOnly: true })
          .exactOptional(),
        filter: z
          .string()
          .meta({ description: 'This field contains the filter expression' })
          .exactOptional(),
        fromTime: z
          .string()
          .meta({ description: 'Legacy field: not used. Contains the from time for the report' })
          .exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
            readOnly: true,
          })
          .exactOptional(),
        lastViewedAt: z
          .string()
          .meta({
            description: 'Output only. Last viewed time of this entity as milliseconds since epoch',
            readOnly: true,
          })
          .exactOptional(),
        limit: z
          .string()
          .meta({
            description:
              'Legacy field: not used This field contains the limit for the result retrieved',
          })
          .exactOptional(),
        metrics: z
          .array(GoogleCloudApigeeV1CustomReportMetricSchema)
          .meta({ description: 'Required. This contains the list of metrics' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Unique identifier for the report T his is a legacy field used to encode custom report unique id',
          })
          .exactOptional(),
        offset: z
          .string()
          .meta({
            description: 'Legacy field: not used. This field contains the offset for the data',
          })
          .exactOptional(),
        organization: z
          .string()
          .meta({ description: 'Output only. Organization name', readOnly: true })
          .exactOptional(),
        properties: z
          .array(GoogleCloudApigeeV1ReportPropertySchema)
          .meta({ description: 'This field contains report properties such as ui metadata etc.' })
          .exactOptional(),
        sortByCols: z
          .array(z.string())
          .meta({
            description: 'Legacy field: not used much. Contains the list of sort by columns',
          })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({
            description:
              'Legacy field: not used much. Contains the sort order for the sort columns',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Legacy field: not used. This field contains a list of tags associated with custom report',
          })
          .exactOptional(),
        timeUnit: z
          .string()
          .meta({ description: 'This field contains the time unit of aggregation for the report' })
          .exactOptional(),
        toTime: z
          .string()
          .meta({ description: 'Legacy field: not used. Contains the end time for the report' })
          .exactOptional(),
        topk: z
          .string()
          .meta({
            description:
              'Legacy field: not used. This field contains the top k parameter value for restricting the result',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1CustomReportSchema),
  getV1ParentResourcefiles: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/resourcefiles',
      tags: ['organizations'],
      description:
        'Lists all resource files, optionally filtering by type. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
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
        type: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema),
  postV1ParentResourcefiles: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/resourcefiles',
      tags: ['organizations'],
      description:
        'Creates a resource file. Specify the `Content-Type` as `application/octet-stream` or `multipart/form-data`. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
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
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'The HTTP Content-Type header value specifying the content type of the body.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The HTTP request/response body as raw binary.' })
          .exactOptional(),
        extensions: z
          .array(
            z.record(
              z.string(),
              z
                .any()
                .meta({
                  description: 'Properties of the object. Contains field @type with type URL.',
                }),
            ),
          )
          .meta({
            description:
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ResourceFileSchema),
  getV1ParentResourcefilesType: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/resourcefiles/{type}',
      tags: ['organizations'],
      description:
        'Lists all resource files, optionally filtering by type. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        type: z.string(),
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
    .output(GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema),
  getV1ParentResourcefilesTypeName: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/resourcefiles/{type}/{name}',
      tags: ['organizations'],
      description:
        'Gets the contents of a resource file. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        type: z.string(),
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
    .output(GoogleApiHttpBodySchema),
  putV1ParentResourcefilesTypeName: oc
    .route({
      method: 'PUT',
      path: '/v1/{parent}/resourcefiles/{type}/{name}',
      tags: ['organizations'],
      description:
        'Updates a resource file. Specify the `Content-Type` as `application/octet-stream` or `multipart/form-data`. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        type: z.string(),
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
        contentType: z
          .string()
          .meta({
            description:
              'The HTTP Content-Type header value specifying the content type of the body.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The HTTP request/response body as raw binary.' })
          .exactOptional(),
        extensions: z
          .array(
            z.record(
              z.string(),
              z
                .any()
                .meta({
                  description: 'Properties of the object. Contains field @type with type URL.',
                }),
            ),
          )
          .meta({
            description:
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ResourceFileSchema),
  deleteV1ParentResourcefilesTypeName: oc
    .route({
      method: 'DELETE',
      path: '/v1/{parent}/resourcefiles/{type}/{name}',
      tags: ['organizations'],
      description:
        'Deletes a resource file. For more information about resource files, see [Resource files](https://cloud.google.com/apigee/docs/api-platform/develop/resource-files).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        type: z.string(),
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
    .output(GoogleCloudApigeeV1ResourceFileSchema),
  getV1ParentSecurityIncidents: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/securityIncidents',
      tags: ['organizations'],
      description:
        'ListSecurityIncidents lists all the security incident associated with the environment.',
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
    .output(GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema),
  getV1ParentSecurityProfiles: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/securityProfiles',
      tags: ['organizations'],
      description:
        'ListSecurityProfiles lists all the security profiles associated with the org including attached and unattached profiles.',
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
    .output(GoogleCloudApigeeV1ListSecurityProfilesResponseSchema),
  getV1ParentSecurityReports: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/securityReports',
      tags: ['organizations'],
      description: 'Return a list of Security Reports',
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
        dataset: z.string().exactOptional(),
        from: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        status: z.string().exactOptional(),
        submittedBy: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityReportsResponseSchema),
  postV1ParentSecurityReports: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/securityReports',
      tags: ['organizations'],
      description:
        'Submit a report request to be processed in the background. If the submission succeeds, the API returns a 200 status and an ID that refer to the report request. In addition to the HTTP status 200, the `state` of "enqueued" means that the request succeeded.',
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
        csvDelimiter: z
          .string()
          .meta({
            description:
              'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
          })
          .exactOptional(),
        dimensions: z
          .array(z.string())
          .meta({
            description:
              'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Security Report display name which users can specify.' })
          .exactOptional(),
        envgroupHostname: z
          .string()
          .meta({
            description:
              'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
          })
          .exactOptional(),
        groupByTimeUnit: z
          .string()
          .meta({
            description:
              'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ description: 'Maximum number of rows that can be returned in the result.' })
          .exactOptional(),
        metrics: z
          .array(GoogleCloudApigeeV1SecurityReportQueryMetricSchema)
          .meta({ description: 'A list of Metrics.' })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({
            description:
              'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
          })
          .exactOptional(),
        reportDefinitionId: z
          .string()
          .meta({ description: 'Report Definition ID.' })
          .exactOptional(),
        timeRange: z
          .any()
          .meta({
            description:
              'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1SecurityReportSchema),
  getV1ParentSharedflows: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/sharedflows',
      tags: ['organizations'],
      description: 'Lists all shared flows in the organization.',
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
        includeMetaData: z.stringbool().exactOptional(),
        includeRevisions: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListSharedFlowsResponseSchema),
  postV1ParentSharedflows: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/sharedflows',
      tags: ['organizations'],
      description:
        'Uploads a ZIP-formatted shared flow configuration bundle to an organization. If the shared flow already exists, this creates a new revision of it. If the shared flow does not exist, this creates it. Once imported, the shared flow revision must be deployed before it can be accessed at runtime. The size limit of a shared flow bundle is 15 MB.',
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
        action: z.string().exactOptional(),
        name: z.string().exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'The HTTP Content-Type header value specifying the content type of the body.',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The HTTP request/response body as raw binary.' })
          .exactOptional(),
        extensions: z
          .array(
            z.record(
              z.string(),
              z
                .any()
                .meta({
                  description: 'Properties of the object. Contains field @type with type URL.',
                }),
            ),
          )
          .meta({
            description:
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1SharedFlowRevisionSchema),
  getV1ParentSubscriptions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/subscriptions',
      tags: ['organizations'],
      description: 'Lists all API product subscriptions for a developer.',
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
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startKey: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema),
  postV1ParentSubscriptions: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/subscriptions',
      tags: ['organizations'],
      description: 'Creates a subscription to an API product. ',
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
        apiproduct: z
          .string()
          .meta({
            description:
              'Name of the API product for which the developer is purchasing a subscription.',
          })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({
            description:
              'Output only. Time when the API product subscription was created in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description: 'Time when the API product subscription ends in milliseconds since epoch.',
          })
          .exactOptional(),
        lastModifiedAt: z
          .string()
          .meta({
            description:
              'Output only. Time when the API product subscription was last modified in milliseconds since epoch.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. Name of the API product subscription.',
            readOnly: true,
          })
          .exactOptional(),
        startTime: z
          .string()
          .meta({
            description:
              'Time when the API product subscription starts in milliseconds since epoch.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperSubscriptionSchema),
  postV1ParentTargetservers: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/targetservers',
      tags: ['organizations'],
      description: 'Creates a TargetServer in the specified environment.',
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
        name: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. A human-readable description of this TargetServer.' })
          .exactOptional(),
        host: z
          .string()
          .meta({
            description:
              'Required. The host name this target connects to. Value must be a valid hostname as described by RFC-1123.',
          })
          .exactOptional(),
        isEnabled: z
          .boolean()
          .meta({
            description:
              'Optional. Enabling/disabling a TargetServer is useful when TargetServers are used in load balancing configurations, and one or more TargetServers need to taken out of rotation periodically. Defaults to true.',
          })
          .exactOptional(),
        port: z
          .int32()
          .meta({
            description:
              'Required. The port number this target connects to on the given host. Value must be between 1 and 65535, inclusive.',
          })
          .exactOptional(),
        protocol: z
          .enum(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC'])
          .meta({ description: 'Immutable. The protocol used by this TargetServer.' })
          .exactOptional(),
        sSLInfo: GoogleCloudApigeeV1TlsInfoSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1TargetServerSchema),
  postV1ParentSubscribe: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}:subscribe',
      tags: ['organizations'],
      description:
        'Creates a subscription for the environment\'s Pub/Sub topic. The server will assign a random name for this subscription. The "name" and "push_config" must *not* be specified.',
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
      }),
    )
    .output(GoogleCloudApigeeV1SubscriptionSchema),
  postV1ParentUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}:unsubscribe',
      tags: ['organizations'],
      description: "Deletes a subscription for the environment's Pub/Sub topic.",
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
        name: z
          .string()
          .meta({
            description:
              'Full name of the Pub/Sub subcription. Use the following structure in your request: `subscription "projects/foo/subscription/bar"`',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1ProfileEnvironmentComputeEnvironmentScores: oc
    .route({
      method: 'POST',
      path: '/v1/{profileEnvironment}:computeEnvironmentScores',
      tags: ['organizations'],
      description:
        'ComputeEnvironmentScores calculates scores for requested time range for the specified security profile and environment.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileEnvironment: z.string(),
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
        filters: z
          .array(GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema)
          .meta({
            description:
              'Optional. Filters are used to filter scored components. Return all the components if no filter is mentioned. Example: [{ "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" }, { "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target", }] This will return components with path: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" OR "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target"',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Optional. The maximum number of subcomponents to be returned in a single page. The service may return fewer than this value. If unspecified, at most 100 subcomponents will be returned in a single page.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'Optional. A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          })
          .exactOptional(),
        timeRange: GoogleTypeIntervalSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema),
  postV1ProjectProvisionOrganization: oc
    .route({
      method: 'POST',
      path: '/v1/{project}:provisionOrganization',
      tags: ['projects'],
      description:
        'Provisions a new Apigee organization with a functioning runtime. This is the standard way to create trial organizations for a free Apigee trial.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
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
        analyticsRegion: z
          .string()
          .meta({
            description:
              'Primary Cloud Platform region for analytics data storage. For valid values, see [Create an organization](https://cloud.google.com/apigee/docs/hybrid/latest/precog-provision). Defaults to `us-west1`.',
          })
          .exactOptional(),
        authorizedNetwork: z
          .string()
          .meta({
            description:
              'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork`',
          })
          .exactOptional(),
        runtimeLocation: z
          .string()
          .meta({
            description:
              'Cloud Platform location for the runtime instance. Defaults to zone `us-west1-a`. If a region is provided, `EVAL` organizations will use the region for automatically selecting a zone for the runtime instance.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1/{resource}:getIamPolicy',
      tags: ['organizations'],
      description:
        'Gets the IAM policy on an environment. For more information, see [Manage users, roles, and permissions using the API](https://cloud.google.com/apigee/docs/api-platform/system-administration/manage-users-roles). You must have the `apigee.environments.getIamPolicy` permission to call this API.',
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
      tags: ['organizations'],
      description:
        'Sets the IAM policy on an environment, if the policy already exists it will be replaced. For more information, see [Manage users, roles, and permissions using the API](https://cloud.google.com/apigee/docs/api-platform/system-administration/manage-users-roles). You must have the `apigee.environments.setIamPolicy` permission to call this API.',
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
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:testIamPermissions',
      tags: ['organizations'],
      description:
        'Tests the permissions of a user on an environment, and returns a subset of permissions that the user has on the environment. If the environment does not exist, an empty permission set is returned (a NOT_FOUND error is not returned).',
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
    .output(GoogleIamV1TestIamPermissionsResponseSchema),
}
