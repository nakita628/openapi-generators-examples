import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Organizations: t.procedure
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
        parent: z.string().exactOptional(),
        addonsConfig: GoogleCloudApigeeV1AddonsConfigSchema.meta({
          description: 'Addon configurations of the Apigee organization.',
        }).exactOptional(),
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
        properties: GoogleCloudApigeeV1PropertiesSchema.meta({
          description: 'Properties defined in the Apigee organization profile.',
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InstanceReportStatus: t.procedure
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
        instance: z.string(),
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
    .output(GoogleCloudApigeeV1ReportInstanceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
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
        format: z.enum(['INGRESS_CONFIG_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
        envgroupHostname: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        realtime: z.boolean().exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        sortby: z.string().exactOptional(),
        timeRange: z.string().exactOptional(),
        timeUnit: z.string().exactOptional(),
        topk: z.string().exactOptional(),
        tsAscending: z.boolean().exactOptional(),
        tzo: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiCategorySchema)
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
        ignoreExpiryValidation: z.boolean().exactOptional(),
        ignoreNewlineValidation: z.boolean().exactOptional(),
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
    .output(GoogleCloudApigeeV1CustomReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Name: t.procedure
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
        validate: z.boolean().exactOptional(),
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
    .output(GoogleCloudApigeeV1SharedFlowRevisionSchema)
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
        retention: z.enum(['DELETION_RETENTION_UNSPECIFIED', 'MINIMUM']).exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiResponseWrapperSchema)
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
        id: z.string().meta({ description: 'ID of the category (a UUID).' }).exactOptional(),
        siteId: z.string().meta({ description: 'Name of the portal.' }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Time the category was last modified in milliseconds since epoch.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAttributes: t.procedure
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
        attribute: z
          .array(GoogleCloudApigeeV1AttributeSchema)
          .meta({ description: 'List of attributes.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1AttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameCertificate: t.procedure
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
    .output(GoogleApiHttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameCsr: t.procedure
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
    .output(GoogleApiHttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NameData: t.procedure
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
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameDeployments: t.procedure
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
    .output(GoogleCloudApigeeV1DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDeployments: t.procedure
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
        override: z.boolean().exactOptional(),
        serviceAccount: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NameDeployments: t.procedure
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
        sequencedRollout: z.boolean().exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDeploymentsGenerateDeployChangeReport: t.procedure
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
        override: z.boolean().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeploymentChangeReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDeploymentsGenerateUndeployChangeReport: t.procedure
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
    .output(GoogleCloudApigeeV1DeploymentChangeReportSchema)
    .mutation(() => {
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
  postV1NameActivate: t.procedure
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAdjust: t.procedure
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
        adjustment: GoogleTypeMoneySchema.meta({
          description:
            '* A positive value of `adjustment` means that that the API provider wants to adjust the balance for an under-charged developer i.e. the balance of the developer will decrease. * A negative value of `adjustment` means that that the API provider wants to adjust the balance for an over-charged developer i.e. the balance of the developer will increase.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperBalanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCredit: t.procedure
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
        transactionAmount: GoogleTypeMoneySchema.meta({
          description:
            'The amount of money to be credited. The wallet corresponding to the currency specified within `transaction_amount` will be updated. For example, if you specified `currency_code` within `transaction_amount` as "USD", then the amount would be added to the wallet which has the "USD" currency or if no such wallet exists, a new wallet will be created with the "USD" currency.',
        }).exactOptional(),
        transactionId: z
          .string()
          .meta({
            description:
              'Each transaction_id uniquely identifies a credit balance request. If multiple requests are received with the same transaction_id, only one of them will be considered.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperBalanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameExpire: t.procedure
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
    .output(GoogleCloudApigeeV1DeveloperSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameGenerateDownloadUrl: t.procedure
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
    .output(GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetProjectMapping: t.procedure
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
    .output(GoogleCloudApigeeV1OrganizationProjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameGetSyncAuthorization: t.procedure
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
    .output(GoogleCloudApigeeV1SyncAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameListRevisions: t.procedure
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
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameSetSyncAuthorization: t.procedure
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
    .output(GoogleCloudApigeeV1SyncAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrgenvSecurityStatsQueryTabularStats: t.procedure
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
        orgenv: z.string(),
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
        timeRange: GoogleTypeIntervalSchema.meta({
          description: 'Time range for the stats.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1QueryTabularStatsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrgenvSecurityStatsQueryTimeSeriesStats: t.procedure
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
        orgenv: z.string(),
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
        timeRange: GoogleTypeIntervalSchema.meta({
          description: 'Required. Time range for the stats.',
        }).exactOptional(),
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
    .output(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrgSetAddons: t.procedure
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
        org: z.string(),
        addonsConfig: GoogleCloudApigeeV1AddonsConfigSchema.meta({
          description: 'Required. Add-on configurations.',
        }).exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Parent: t.procedure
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
      }),
    )
    .output(GoogleCloudApigeeV1ListOrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAliases: t.procedure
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
        _password: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        format: z.string().exactOptional(),
        ignoreExpiryValidation: z.boolean().exactOptional(),
        ignoreNewlineValidation: z.boolean().exactOptional(),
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
    .output(GoogleCloudApigeeV1AliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAnalyticsDatastores: t.procedure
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
        targetType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListDatastoresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAnalyticsDatastores: t.procedure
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
        createTime: z
          .string()
          .meta({
            description:
              'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            readOnly: true,
          })
          .exactOptional(),
        datastoreConfig: GoogleCloudApigeeV1DatastoreConfigSchema.meta({
          description: 'Datastore Configurations.',
        }).exactOptional(),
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
    .output(GoogleCloudApigeeV1DatastoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAnalyticsDatastoresTest: t.procedure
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
        createTime: z
          .string()
          .meta({
            description:
              'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            readOnly: true,
          })
          .exactOptional(),
        datastoreConfig: GoogleCloudApigeeV1DatastoreConfigSchema.meta({
          description: 'Datastore Configurations.',
        }).exactOptional(),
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
    .output(GoogleCloudApigeeV1TestDatastoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAnalyticsExports: t.procedure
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
      }),
    )
    .output(GoogleCloudApigeeV1ListExportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAnalyticsExports: t.procedure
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
        dateRange: GoogleCloudApigeeV1DateRangeSchema.meta({
          description: 'Required. Date range of the data to export.',
        }).exactOptional(),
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
    .output(GoogleCloudApigeeV1ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentApicategories: t.procedure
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
      }),
    )
    .output(GoogleCloudApigeeV1ListApiCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentApicategories: t.procedure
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
        id: z.string().meta({ description: 'ID of the category (a UUID).' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the category.' }).exactOptional(),
        siteId: z.string().meta({ description: 'Name of the portal.' }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Time the category was last modified in milliseconds since epoch.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ApiCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentApiproducts: t.procedure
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
        attributename: z.string().exactOptional(),
        attributevalue: z.string().exactOptional(),
        count: z.string().exactOptional(),
        expand: z.boolean().exactOptional(),
        startKey: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListApiProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentApiproducts: t.procedure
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
        graphqlOperationGroup: GoogleCloudApigeeV1GraphQLOperationGroupSchema.meta({
          description:
            'Configuration used to group Apigee proxies or remote services with graphQL operation name, graphQL operation type and quotas. This grouping allows us to precisely set quota for a particular combination of graphQL name and operation type for a particular proxy request. If graphQL name is not set, this would imply quota will be applied on all graphQL requests matching the operation type.',
        }).exactOptional(),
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
        operationGroup: GoogleCloudApigeeV1OperationGroupSchema.meta({
          description:
            'Configuration used to group Apigee proxies or remote services with resources, method types, and quotas. The resource refers to the resource URI (excluding the base path). With this grouping, the API product creator is able to fine-tune and give precise control over which REST methods have access to specific resources and how many calls can be made (using the `quota` setting). **Note:** The `api_resources` setting cannot be specified for both the API product and operation group; otherwise the call will fail.',
        }).exactOptional(),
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
    .output(GoogleCloudApigeeV1ApiProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentApis: t.procedure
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
        includeMetaData: z.boolean().exactOptional(),
        includeRevisions: z.boolean().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListApiProxiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentApis: t.procedure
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
        action: z.string().exactOptional(),
        name: z.string().exactOptional(),
        validate: z.boolean().exactOptional(),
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
    .output(GoogleCloudApigeeV1ApiProxyRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentApps: t.procedure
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
        count: z.string().exactOptional(),
        expand: z.boolean().exactOptional(),
        shallowExpand: z.boolean().exactOptional(),
        startKey: z.string().exactOptional(),
        includeCred: z.boolean().exactOptional(),
        keyStatus: z.string().exactOptional(),
        rows: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListDeveloperAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentApps: t.procedure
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
    .output(GoogleCloudApigeeV1DeveloperAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentArchiveDeployments: t.procedure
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
    .output(GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentArchiveDeployments: t.procedure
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentArchiveDeploymentsGenerateUploadUrl: t.procedure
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
      }),
    )
    .output(GoogleCloudApigeeV1GenerateUploadUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAttachments: t.procedure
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
    .output(GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAttachments: t.procedure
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
      }),
    )
    .output(GoogleCloudApigeeV1AttributesSchema)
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
        attribute: z
          .array(GoogleCloudApigeeV1AttributeSchema)
          .meta({ description: 'List of attributes.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1AttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCanaryevaluations: t.procedure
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
        metricLabels: GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema.meta({
          description: 'Required. Labels used to filter the metrics used for a canary evaluation.',
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDatacollectors: t.procedure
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
    .output(GoogleCloudApigeeV1ListDataCollectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDatacollectors: t.procedure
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
    .output(GoogleCloudApigeeV1DataCollectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDebugsessions: t.procedure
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
    .output(GoogleCloudApigeeV1ListDebugSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDebugsessions: t.procedure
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
    .output(GoogleCloudApigeeV1DebugSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDeployments: t.procedure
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
        sharedFlows: z.boolean().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDevelopers: t.procedure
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
        app: z.string().exactOptional(),
        count: z.string().exactOptional(),
        expand: z.boolean().exactOptional(),
        ids: z.string().exactOptional(),
        includeCompany: z.boolean().exactOptional(),
        startKey: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListOfDevelopersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDevelopers: t.procedure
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
    .output(GoogleCloudApigeeV1DeveloperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEndpointAttachments: t.procedure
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
    .output(GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEndpointAttachments: t.procedure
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEntries: t.procedure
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
    .output(GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEntries: t.procedure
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
    .output(GoogleCloudApigeeV1KeyValueEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEnvgroups: t.procedure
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
    .output(GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEnvgroups: t.procedure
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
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
    .output(GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentHostQueries: t.procedure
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
        dataset: z.string().exactOptional(),
        envgroupHostname: z.string().exactOptional(),
        from: z.string().exactOptional(),
        inclQueriesWithoutReport: z.string().exactOptional(),
        status: z.string().exactOptional(),
        submittedBy: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListAsyncQueriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentHostQueries: t.procedure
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
    .output(GoogleCloudApigeeV1AsyncQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentHostSecurityReports: t.procedure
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
        dataset: z.string().exactOptional(),
        envgroupHostname: z.string().exactOptional(),
        from: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        status: z.string().exactOptional(),
        submittedBy: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentHostSecurityReports: t.procedure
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
    .output(GoogleCloudApigeeV1SecurityReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentInstances: t.procedure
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
    .output(GoogleCloudApigeeV1ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentInstances: t.procedure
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeys: t.procedure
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
    .output(GoogleCloudApigeeV1DeveloperAppKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeysCreate: t.procedure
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
    .output(GoogleCloudApigeeV1DeveloperAppKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeystores: t.procedure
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
        name: z.string().exactOptional(),
        aliases: z
          .array(z.string())
          .meta({ description: 'Output only. Aliases in this keystore.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1KeystoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeyvaluemaps: t.procedure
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
    .output(GoogleCloudApigeeV1KeyValueMapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentNatAddresses: t.procedure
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
    .output(GoogleCloudApigeeV1ListNatAddressesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentNatAddresses: t.procedure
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentOverrides: t.procedure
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
    .output(GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentOverrides: t.procedure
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
        samplingConfig: GoogleCloudApigeeV1TraceSamplingConfigSchema.meta({
          description: 'Trace configuration to override.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1TraceConfigOverrideSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentQueries: t.procedure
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
        dataset: z.string().exactOptional(),
        from: z.string().exactOptional(),
        inclQueriesWithoutReport: z.string().exactOptional(),
        status: z.string().exactOptional(),
        submittedBy: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListAsyncQueriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentQueries: t.procedure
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
    .output(GoogleCloudApigeeV1AsyncQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRateplans: t.procedure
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
        count: z.int().exactOptional(),
        expand: z.boolean().exactOptional(),
        orderBy: z.string().exactOptional(),
        startKey: z.string().exactOptional(),
        state: z.enum(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED']).exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListRatePlansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentRateplans: t.procedure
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
        fixedRecurringFee: GoogleTypeMoneySchema.meta({
          description:
            'Fixed amount that is charged at a defined interval and billed in advance of use of the API product. The fee will be prorated for the first billing period.',
        }).exactOptional(),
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
        setupFee: GoogleTypeMoneySchema.meta({
          description: 'Initial, one-time fee paid when purchasing the API product.',
        }).exactOptional(),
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
    .output(GoogleCloudApigeeV1RatePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentReferences: t.procedure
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
    .output(GoogleCloudApigeeV1ReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentReports: t.procedure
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
        expand: z.boolean().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListCustomReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentReports: t.procedure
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
    .output(GoogleCloudApigeeV1CustomReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentResourcefiles: t.procedure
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
        type: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentResourcefiles: t.procedure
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
    .output(GoogleCloudApigeeV1ResourceFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentResourcefilesType: t.procedure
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
        type: z.string(),
      }),
    )
    .output(GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentResourcefilesTypeName: t.procedure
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
        type: z.string(),
        name: z.string(),
      }),
    )
    .output(GoogleApiHttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ParentResourcefilesTypeName: t.procedure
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
        type: z.string(),
        name: z.string(),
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
    .output(GoogleCloudApigeeV1ResourceFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ParentResourcefilesTypeName: t.procedure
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
        type: z.string(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudApigeeV1ResourceFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSecurityIncidents: t.procedure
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
    .output(GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSecurityProfiles: t.procedure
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
    .output(GoogleCloudApigeeV1ListSecurityProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSecurityReports: t.procedure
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
        dataset: z.string().exactOptional(),
        from: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        status: z.string().exactOptional(),
        submittedBy: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSecurityReports: t.procedure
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
    .output(GoogleCloudApigeeV1SecurityReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSharedflows: t.procedure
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
        includeMetaData: z.boolean().exactOptional(),
        includeRevisions: z.boolean().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListSharedFlowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSharedflows: t.procedure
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
    .output(GoogleCloudApigeeV1SharedFlowRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSubscriptions: t.procedure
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
        count: z.int().exactOptional(),
        startKey: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSubscriptions: t.procedure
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
    .output(GoogleCloudApigeeV1DeveloperSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTargetservers: t.procedure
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
        sSLInfo: GoogleCloudApigeeV1TlsInfoSchema.meta({
          description:
            'Optional. Specifies TLS configuration info for this TargetServer. The JSON name is `sSLInfo` for legacy/backwards compatibility reasons -- Edge originally supported SSL, and the name is still used for TLS configuration.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1TargetServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSubscribe: t.procedure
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
      }),
    )
    .output(GoogleCloudApigeeV1SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentUnsubscribe: t.procedure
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
        name: z
          .string()
          .meta({
            description:
              'Full name of the Pub/Sub subcription. Use the following structure in your request: `subscription "projects/foo/subscription/bar"`',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProfileEnvironmentComputeEnvironmentScores: t.procedure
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
        profileEnvironment: z.string(),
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
        timeRange: GoogleTypeIntervalSchema.meta({
          description:
            'Required. Time range for score calculation. At most 14 days of scores will be returned.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectProvisionOrganization: t.procedure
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
        project: z.string(),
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
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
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
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
